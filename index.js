/**
 * Host half of the plan revision bundle.
 *
 * The built-in plan mode logs every exit_plan_mode invocation as a separate
 * tool call. This projection folds the session log into logical plan documents:
 * every complete plan submitted while plan mode stays active is a revision of
 * the document first submitted in that plan-mode entry; leaving plan mode ends
 * the document. The client half uses this view to render one card per document
 * and to keep one sidebar tab updated in place.
 */
import { createHash } from 'node:crypto'

/** Wire key read by the browser half through useProjection(). */
export const PLAN_REVISIONS_KEY = 'planRevisions'
/** Wire key of the live implementation checklist shown at the end of a plan document. */
export const PLAN_TODOS_KEY = 'planTodos'

const ZERO_STATE = Object.freeze({
  active: false,
  epoch: 0,
  currentPlanId: null,
  plans: [],
})

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Read the complete plan Markdown carried by a native or PTC exit_plan_mode call. */
function submittedPlanOf(event) {
  if (event.type !== 'tool/call' && event.type !== 'tool/ptc-dispatch-start' && event.type !== 'tool/ptc-dispatch') return undefined
  const data = event.data
  if (!isRecord(data) || data.name !== 'exit_plan_mode') return undefined
  const callId = event.type === 'tool/call' ? data.callId : data.subCallId
  if (typeof callId !== 'string' || callId === '') return undefined
  let args = data.arguments
  if (event.type === 'tool/call') {
    if (typeof args !== 'string') return undefined
    try { args = JSON.parse(args) } catch { return undefined }
  }
  if (!isRecord(args) || typeof args.plan !== 'string') return undefined
  const markdown = args.plan
  const title = /^#\s+(\S[^\r\n]*)/.exec(markdown.trim())?.[1]
  if (title === undefined) return undefined
  return { callId, markdown, title }
}

function digestOf(markdown) {
  return createHash('sha256').update(markdown.trim(), 'utf8').digest('hex')
}

/** Pure fold: same state reference for events that do not change a logical plan. */
export function applyPlanRevisionEvent(state, event) {
  if (!isRecord(event)) return state
  if (event.type === 'plan/mode') {
    const active = isRecord(event.data) && event.data.active === true
    if (active === state.active) return state
    return {
      active,
      epoch: active ? state.epoch + 1 : state.epoch,
      currentPlanId: null,
      plans: state.plans,
    }
  }
  const submitted = submittedPlanOf(event)
  if (submitted === undefined || !state.active) return state

  const { callId, markdown, title } = submitted
  const digest = digestOf(markdown)
  if (state.currentPlanId === null) {
    const plan = {
      id: callId,
      callIds: [callId],
      latestCallId: callId,
      revision: 1,
      latestTitle: title,
      lastDigest: digest,
    }
    return { ...state, currentPlanId: callId, plans: [...state.plans, plan] }
  }

  const index = state.plans.findIndex(plan => plan.id === state.currentPlanId)
  if (index < 0) return state
  const current = state.plans[index]
  if (current.callIds.includes(callId)) return state
  const changed = current.lastDigest !== digest
  const next = {
    ...current,
    callIds: [...current.callIds, callId],
    latestCallId: callId,
    revision: changed ? current.revision + 1 : current.revision,
    latestTitle: changed ? title : current.latestTitle,
    lastDigest: digest,
  }
  const plans = state.plans.slice()
  plans[index] = next
  return { ...state, plans }
}

function parseState(value) {
  if (!isRecord(value)) throw new Error('planRevisions state must be an object')
  if (typeof value.active !== 'boolean') throw new Error('planRevisions.active must be boolean')
  if (!Number.isSafeInteger(value.epoch) || value.epoch < 0) throw new Error('planRevisions.epoch must be a non-negative integer')
  if (value.currentPlanId !== null && typeof value.currentPlanId !== 'string') throw new Error('planRevisions.currentPlanId must be string or null')
  if (!Array.isArray(value.plans)) throw new Error('planRevisions.plans must be an array')
  for (const plan of value.plans) {
    if (!isRecord(plan) || typeof plan.id !== 'string' || typeof plan.latestCallId !== 'string') throw new Error('planRevisions plan identity is invalid')
    if (!Array.isArray(plan.callIds) || plan.callIds.length === 0 || !plan.callIds.every(id => typeof id === 'string')) throw new Error('planRevisions plan callIds are invalid')
    if (!Number.isSafeInteger(plan.revision) || plan.revision < 1) throw new Error('planRevisions plan revision is invalid')
    if (typeof plan.latestTitle !== 'string' || typeof plan.lastDigest !== 'string') throw new Error('planRevisions plan summary is invalid')
  }
  return value
}

function parseView(value) {
  if (!isRecord(value) || typeof value.active !== 'boolean' || !Array.isArray(value.plans)) throw new Error('planRevisions view is invalid')
  for (const plan of value.plans) {
    if (!isRecord(plan) || typeof plan.id !== 'string' || typeof plan.latestCallId !== 'string' || typeof plan.latestTitle !== 'string') throw new Error('planRevisions view plan is invalid')
    if (!Number.isSafeInteger(plan.revision) || plan.revision < 1 || !Array.isArray(plan.callIds) || !plan.callIds.every(id => typeof id === 'string')) throw new Error('planRevisions view plan details are invalid')
  }
  return value
}

/** Definition registered in ctx.sessionProjections; plain parse objects keep the bundle dependency-free. */
export const planRevisionsDefinition = {
  key: PLAN_REVISIONS_KEY,
  stateVersion: 1,
  stateSchema: { parse: parseState },
  init: () => ZERO_STATE,
  apply: applyPlanRevisionEvent,
  wire: {
    summary: false,
    viewSchema: { parse: parseView },
    view: state => ({
      active: state.active,
      plans: state.plans.map(plan => ({
        id: plan.id,
        callIds: plan.callIds,
        latestCallId: plan.latestCallId,
        revision: plan.revision,
        latestTitle: plan.latestTitle,
      })),
    }),
  },
}

const TODO_STATUSES = new Set(['pending', 'in_progress', 'completed'])
const EMPTY_TODOS = Object.freeze({ items: null, frozen: false })

function validTodos(value) {
  if (!Array.isArray(value)) return null
  const items = []
  for (const item of value) {
    if (!isRecord(item) || typeof item.content !== 'string' || item.content.trim() === '') return null
    if (typeof item.status !== 'string' || !TODO_STATUSES.has(item.status)) return null
    items.push({ content: item.content, status: item.status })
  }
  return items
}

/**
 * Fold the built-in todo_write snapshots into the implementation checklist of
 * the latest plan cycle. Entering plan mode starts without a checklist; once an
 * approved implementation completes every item, that finished list is kept for
 * the plan document even after later turns clear the transient `todos` view.
 */
export function applyPlanTodoEvent(state, event) {
  if (!isRecord(event)) return state
  if (event.type === 'plan/mode' && isRecord(event.data) && event.data.active === true) {
    return state.items === null && !state.frozen ? state : EMPTY_TODOS
  }
  if (event.type === 'todo/write' && !state.frozen) {
    const next = validTodos(isRecord(event.data) ? event.data.todos : undefined)
    if (next === null) return state
    return { items: next, frozen: next.length > 0 && next.every(item => item.status === 'completed') }
  }
  return state
}

function parseTodoState(value) {
  if (!isRecord(value) || typeof value.frozen !== 'boolean') throw new Error('planTodos state is invalid')
  const items = value.items === null ? null : validTodos(value.items)
  if (value.items !== null && items === null) throw new Error('planTodos.items is invalid')
  return { items, frozen: value.frozen }
}

/** Definition registered in ctx.sessionProjections; read by the plan document. */
export const planTodosDefinition = {
  key: PLAN_TODOS_KEY,
  stateVersion: 1,
  stateSchema: { parse: parseTodoState },
  init: () => EMPTY_TODOS,
  apply: applyPlanTodoEvent,
  wire: {
    summary: false,
    viewSchema: { parse: parseTodoState },
    view: state => state,
  },
}

export const inject = ['sessionProjections']

/** Register the revision log fold; the plugin fiber owns its release. */
export async function apply(ctx) {
  await ctx.sessionProjections.register(planRevisionsDefinition)
  await ctx.sessionProjections.register(planTodosDefinition)
}
