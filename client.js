window.__ModuleLoader__.load({
  id: 'dsh-plan-workbench',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'planWorkbench';
    const { useEffect, useMemo, useRef, useState } = React;
    const BUILTIN_PLAN_ID = '@deepseek-ai/dsh-client-ui-plan';
    const REVISIONS_KEY = 'planRevisions';
    const PLAN_TODOS_KEY = 'planTodos';

    const ZH = {
      'mode.label': '计划',
      'mode.enterAria': '进入计划模式',
      'mode.enterTitle': '进入计划模式：先调研并给出方案，由你确认后再执行（/plan）',
      'mode.failed': '无法进入计划模式',
      'view.open': '查看计划',
      'view.title': '重新打开当前对话最新的计划（第 {revision} 版）',
      'view.panelHint': '查看当前对话最新的计划文档',
      'doc.loading': '正在读取计划…',
      'doc.failed': '无法读取计划',
      'doc.invalidAddress': '计划地址无效',
      'doc.notFound': '未找到这份计划',
      'doc.unavailable': '计划预览不可用',
      'doc.expired': '临时计划预览已失效，请从仍在等待审批的卡片重新打开。',
      'doc.copy': '复制代码',
      'doc.copied': '已复制',
      'exec.start': '开始执行',
      'exec.starting': '正在开始执行…',
      'exec.retry': '重试开始执行',
      'exec.statusPending': '待确认',
      'exec.statusReady': '待执行',
      'exec.statusStarting': '正在开始执行',
      'exec.statusImplementing': '实施中',
      'exec.statusCompleted': '已实现',
      'exec.statusUnfinished': '实施未完成',
      'exec.statusHistory': '历史版本',
      'exec.startTitle': '确认当前计划并开始实施',
      'exec.errorApprove': '无法批准该计划：审阅请求已失效或不属于当前计划。',
      'exec.errorExit': '无法退出计划模式：{message}',
      'exec.errorSend': '已退出计划模式，但未能发送执行指令：{message}',
      'exec.errorGeneric': '无法开始执行：{message}',
      'exec.errorBusy': '请先处理输入框上方待回答的请求，再开始执行。',
      'exec.prompt': '开始执行这份计划：直接进入实施，不要再次提交计划。请先调用 todo_write，把方案末尾的实施清单（或方案中的实施步骤）登记为待办列表；实施过程中随进度实时更新 todo_write，把当前工作项标为 in_progress，完成一项立即标为 completed，全部完成后确保没有未完成项。',
      'todo.title': '实施清单',
      'todo.count': '{done}/{total} 已完成',
      'todo.hint': '开始执行后随进度实时更新',
      'todo.statusPending': '待开始',
      'todo.statusInProgress': '进行中',
      'todo.statusCompleted': '已完成',
      'card.kind': '计划文档',
      'card.revised': '计划文档 · 已修订至第 {revision} 版',
      'card.openNamed': '打开计划：{title}',
      'card.openNamedRevised': '打开计划：{title}，已修订至第 {revision} 版',
      'card.open': '打开',
      'review.full': '查看全文',
      'review.open': '在侧边栏打开计划',
      'quote.action': '引用',
      'quote.title': '引用选中的计划原文到输入框',
      'quote.failed': '无法引用：请先回到可编辑的输入框（如有待审方案，先点“要求修改”），再试一次。',
    };

    const EN = {
      'mode.label': 'Plan',
      'mode.enterAria': 'Enter plan mode',
      'mode.enterTitle': 'Enter plan mode: explore and propose a plan for your approval before changes are made (/plan)',
      'mode.failed': 'Could not enter plan mode',
      'view.open': 'View plan',
      'view.title': 'Reopen the latest plan in this conversation (version {revision})',
      'view.panelHint': 'Open the latest plan document in this conversation',
      'doc.loading': 'Loading plan…',
      'doc.failed': 'Could not load plan',
      'doc.invalidAddress': 'Invalid plan address',
      'doc.notFound': 'This plan was not found',
      'doc.unavailable': 'Plan preview is unavailable',
      'doc.expired': 'This temporary plan preview has expired. Reopen it from the pending review card.',
      'doc.copy': 'Copy code',
      'doc.copied': 'Copied',
      'exec.start': 'Start implementation',
      'exec.starting': 'Starting…',
      'exec.retry': 'Retry',
      'exec.statusPending': 'Awaiting approval',
      'exec.statusReady': 'Ready to start',
      'exec.statusStarting': 'Starting implementation',
      'exec.statusImplementing': 'Implementing',
      'exec.statusCompleted': 'Implemented',
      'exec.statusUnfinished': 'Implementation unfinished',
      'exec.statusHistory': 'Older version',
      'exec.startTitle': 'Approve the current plan and start implementation',
      'exec.errorApprove': 'Could not approve this plan: the review expired or does not match this plan.',
      'exec.errorExit': 'Could not leave plan mode: {message}',
      'exec.errorSend': 'Plan mode ended, but the implementation request could not be sent: {message}',
      'exec.errorGeneric': 'Could not start implementation: {message}',
      'exec.errorBusy': 'Answer the pending request above the composer before starting implementation.',
      'exec.prompt': 'Start implementing this plan now: go directly into implementation, do not submit another plan. First call todo_write and register the implementation checklist at the end of the plan (or its implementation steps) as your todo list. During implementation keep updating todo_write as work progresses: mark the active item in_progress and mark each item completed immediately when done. Ensure nothing remains unfinished at the end.',
      'todo.title': 'Implementation checklist',
      'todo.count': '{done}/{total} completed',
      'todo.hint': 'Status updates live as implementation progresses',
      'todo.statusPending': 'Not started',
      'todo.statusInProgress': 'In progress',
      'todo.statusCompleted': 'Completed',
      'card.kind': 'Plan document',
      'card.revised': 'Plan document · revised to version {revision}',
      'card.openNamed': 'Open plan: {title}',
      'card.openNamedRevised': 'Open plan: {title}, revised to version {revision}',
      'card.open': 'Open',
      'review.full': 'View full plan',
      'review.open': 'Open plan in sidebar',
      'quote.action': 'Quote',
      'quote.title': 'Quote selected plan text into the composer',
      'quote.failed': 'Could not quote. Return to an editable composer (choose “Request changes” first if a plan is waiting for review), then try again.',
    };

    // Component-local styles; rendered with the control so unmounting removes them.
    // Only host theme tokens are referenced, so light/dark themes stay in sync.
    const STYLES = `
.dsh-pt-wrap{display:inline-flex;align-items:center;gap:6px;min-width:0;}
.dsh-pt-trigger{display:inline-flex;align-items:center;gap:4px;flex:none;height:28px;padding:0 8px;border:none;border-radius:var(--dsw-radius-sm);outline:none;background:transparent;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:13px;line-height:20px;font-weight:500;white-space:nowrap;cursor:pointer;}
.dsh-pt-trigger:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px;}
.dsh-pt-trigger:disabled{opacity:.55;cursor:default;}
@media (hover:hover){.dsh-pt-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);}}
.dsh-pt-trigger:active:not(:disabled){background:var(--dsw-alias-interactive-bg-active);}
.dsh-pt-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;width:14px;height:14px;color:currentColor;}
.dsh-pt-icon svg{display:block;}
.dsh-pt-label{display:block;}
.dsh-pt-error{min-width:0;max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:18px;}
.dsh-pt-cards{display:flex;flex-direction:column;gap:10px;}
.dsh-pt-card{--dsh-pt-card-fill:var(--dsw-alias-card-fill);--dsh-pt-card-hover:var(--dsw-alias-card-fill-hover);box-sizing:border-box;display:flex;align-items:center;gap:10px;min-width:0;width:100%;height:60px;padding:8px 10px;margin:0;border:0.5px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-lg);background:var(--dsh-pt-card-fill);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;transition:background-color 120ms ease;}
@media (hover:hover){.dsh-pt-card:hover{background:var(--dsh-pt-card-hover);}}
.dsh-pt-card:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:3px;}
.dsh-pt-cardIcon{box-sizing:border-box;flex:none;display:grid;place-items:center;width:40px;height:40px;border:0.5px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-card-tile-fill);}
.dsh-pt-cardDetails{display:flex;flex:1;flex-direction:column;gap:2px;min-width:0;}
.dsh-pt-cardTitle{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:500;line-height:20px;}
.dsh-pt-cardMeta{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font-size:10px;line-height:16px;}
.dsh-pt-cardMetaRevised{color:var(--dsw-alias-state-business-primary);font-weight:500;}
.dsh-pt-cardOpen{box-sizing:border-box;display:inline-flex;flex:none;align-items:center;height:28px;padding:4px 8px;border:0.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-button-floating-fill);font-size:12px;line-height:18px;}
.dsh-pt-reviewLink{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;}
@media (hover:hover){.dsh-pt-reviewLink:hover{color:var(--dsw-alias-label-primary);}}
.dsh-pt-reviewLink:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:3px;}
.dsh-pt-reviewChevron{display:inline-flex;flex:none;}
.dsh-pt-reviewChevron svg{display:block;}
.dsh-pt-quote{box-sizing:border-box;position:fixed;z-index:100;display:inline-flex;align-items:center;max-width:calc(100vw - 16px);padding:0;border:0;border-radius:999px;corner-shape:round;overflow:hidden;background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel);font:var(--dsw-font-xs-13);line-height:20px;white-space:nowrap;}
.dsh-pt-quote-action{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 11px;border:0;border-radius:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;white-space:nowrap;cursor:pointer;}
@media (hover:hover){.dsh-pt-quote-action:hover{background:var(--dsw-alias-button-floating-hover);}}
.dsh-pt-quote-action:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px;}
.dsh-pt-quote-glyph{display:inline-flex;flex:none;align-items:center;color:var(--dsw-alias-state-business-primary);}
.dsh-pt-quote-glyph svg{display:block;}
.dsh-pt-quote-error{position:fixed;z-index:100;box-sizing:border-box;max-width:min(300px,calc(100vw - 16px));padding:7px 10px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel);color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:18px;}
.dsh-pt-planPane{display:flex;flex-direction:column;height:100%;min-height:0;min-width:0;color:var(--dsw-alias-label-primary);-webkit-user-select:text;user-select:text;}
.dsh-pt-planBar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;flex:none;box-sizing:border-box;padding:10px 20px;border-bottom:.5px solid var(--dsw-alias-border-l1);}
.dsh-pt-planStatus{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500;white-space:nowrap;}
.dsh-pt-planDot{display:inline-block;flex:none;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-idle-primary);}
.dsh-pt-planStatus[data-tone="pending"] .dsh-pt-planDot{background:var(--dsw-alias-state-warn-primary);}
.dsh-pt-planStatus[data-tone="active"] .dsh-pt-planDot{background:var(--dsw-alias-state-business-primary);animation:dsh-pt-pulse 1.4s ease-in-out infinite;}
.dsh-pt-planStatus[data-tone="done"] .dsh-pt-planDot{background:var(--dsw-alias-state-success-primary);}
.dsh-pt-planActions{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto;}
.dsh-pt-planBtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border:0;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-button-info-fill);color:var(--dsw-alias-label-on-color);font:inherit;font-size:13px;line-height:20px;font-weight:500;white-space:nowrap;cursor:pointer;}
@media (hover:hover){.dsh-pt-planBtn:hover:not(:disabled){background:var(--dsw-alias-button-info-hover);}}
.dsh-pt-planBtn:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px;}
.dsh-pt-planBtn:disabled{opacity:.6;cursor:default;}
.dsh-pt-planBtnIcon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:14px;height:14px;}
.dsh-pt-planBtnIcon svg{display:block;}
.dsh-pt-planError{flex:1 1 100%;margin:0;padding:7px 10px;border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:18px;overflow-wrap:anywhere;}
.dsh-pt-planScroll{flex:1 1 auto;min-height:0;min-width:0;overflow:auto;box-sizing:border-box;padding:20px 24px 40px;overscroll-behavior:contain;}
.dsh-pt-planMessage{padding:24px;color:var(--dsw-alias-label-secondary);font-size:14px;line-height:1.65;}
.dsh-pt-planMessage p{margin:8px 0 0;}
.dsh-pt-doc{min-width:0;color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-base,14px/1.75 sans-serif);overflow-wrap:anywhere;}
.dsh-pt-md-h{margin:1.15em 0 .5em;color:var(--dsw-alias-label-primary);font-weight:600;line-height:1.4;}
.dsh-pt-md-h:first-child{margin-top:0;}
.dsh-pt-md-h1{font-size:1.55em;letter-spacing:-.01em;}
.dsh-pt-md-h2{font-size:1.3em;}
.dsh-pt-md-h3{font-size:1.1em;}
.dsh-pt-md-h4,.dsh-pt-md-h5,.dsh-pt-md-h6{font-size:1em;}
.dsh-pt-md-p{margin:.7em 0;line-height:1.75;}
.dsh-pt-md-strong{font-weight:600;}
.dsh-pt-md-del{opacity:.75;}
.dsh-pt-md-code{padding:.15em .35em;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-2);font-family:var(--ds-font-family-code,ui-monospace,monospace);font-size:.9em;line-height:1.5;}
.dsh-pt-md-preWrap{margin:12px 0;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md);overflow:hidden;background:var(--dsw-alias-bg-layer-2);}
.dsh-pt-md-preHead{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 10px;border-bottom:.5px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-tertiary);font-family:var(--ds-font-family-code,ui-monospace,monospace);font-size:11px;line-height:18px;}
.dsh-pt-md-copy{padding:2px 6px;border:0;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;}
@media (hover:hover){.dsh-pt-md-copy:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);}}
.dsh-pt-md-copy:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px;}
.dsh-pt-md-pre{margin:0;padding:12px 14px;overflow-x:auto;color:var(--dsw-alias-label-primary);font-family:var(--ds-font-family-code,ui-monospace,monospace);font-size:12.5px;line-height:1.65;tab-size:2;white-space:pre;}
.dsh-pt-md-list{margin:.55em 0;padding:0;list-style:none;}
.dsh-pt-md-li{display:flex;align-items:flex-start;gap:8px;margin:.3em 0;font-size:inherit;line-height:1.7;}
.dsh-pt-md-marker{flex:none;min-width:1.3em;color:var(--dsw-alias-label-tertiary);text-align:right;font-variant-numeric:tabular-nums;}
.dsh-pt-md-liText{flex:1 1 auto;min-width:0;}
.dsh-pt-md-quote{margin:.8em 0;padding:.1em 0 .1em 12px;border-left:2px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-label-secondary);}
.dsh-pt-md-hr{margin:1.25em 0;border:0;border-top:1px solid var(--dsw-alias-border-l2);}
.dsh-pt-md-tableWrap{margin:12px 0;overflow-x:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-md);}
.dsh-pt-md-table{width:100%;border-collapse:collapse;font-size:.92em;line-height:1.6;}
.dsh-pt-md-table th,.dsh-pt-md-table td{padding:7px 10px;border-bottom:.5px solid var(--dsw-alias-border-l1);text-align:left;vertical-align:top;}
.dsh-pt-md-table th{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-weight:600;}
.dsh-pt-md-table tr:last-child td{border-bottom:0;}
.dsh-pt-md-link{color:var(--dsw-alias-state-business-primary);text-decoration:none;}
@media (hover:hover){.dsh-pt-md-link:hover{text-decoration:underline;}}
.dsh-pt-md-link:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px;border-radius:2px;}
.dsh-pt-todos{margin-top:24px;padding-top:16px;border-top:1px solid var(--dsw-alias-border-l2);}
.dsh-pt-todosHead{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;}
.dsh-pt-todosTitle{display:inline-flex;align-items:center;gap:6px;margin:0;color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;line-height:20px;}
.dsh-pt-todosCount{flex:none;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;font-variant-numeric:tabular-nums;}
.dsh-pt-todoList{display:flex;flex-direction:column;gap:1px;margin:0;padding:0;list-style:none;}
.dsh-pt-todo{display:flex;align-items:flex-start;gap:8px;padding:4px 0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px;}
.dsh-pt-todoIcon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:16px;height:16px;margin-top:2px;color:var(--dsw-alias-label-tertiary);}
.dsh-pt-todoIcon svg{display:block;}
.dsh-pt-todoText{flex:1 1 auto;min-width:0;overflow-wrap:anywhere;}
.dsh-pt-todoState{flex:none;color:var(--dsw-alias-state-business-primary);font-size:11px;line-height:20px;font-weight:500;white-space:nowrap;}
.dsh-pt-todo[data-plan-todo-status="in_progress"]{color:var(--dsw-alias-label-primary);font-weight:500;}
.dsh-pt-todo[data-plan-todo-status="in_progress"] .dsh-pt-todoIcon{color:var(--dsw-alias-state-business-primary);}
.dsh-pt-todo[data-plan-todo-status="completed"]{color:var(--dsw-alias-label-tertiary);}
.dsh-pt-todo[data-plan-todo-status="completed"] .dsh-pt-todoIcon{color:var(--dsw-alias-state-success-primary);}
.dsh-pt-todoHint{margin:8px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;}
.dsh-pt-spin{animation:dsh-pt-spin 1.1s linear infinite;transform-origin:50% 50%;}
.dsh-pt-srOnly{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
@keyframes dsh-pt-spin{to{transform:rotate(360deg);}}
@keyframes dsh-pt-pulse{0%,100%{opacity:1;}50%{opacity:.35;}}
@media (prefers-reduced-motion:reduce){.dsh-pt-spin,.dsh-pt-planStatus[data-tone="active"] .dsh-pt-planDot{animation:none;}}
@media (max-width:767px){.dsh-pt-planBar{padding:8px 16px;}.dsh-pt-planScroll{padding:16px 18px 32px;}}
`;

    /** Flag glyph drawn in currentColor so the host theme tints it. */
    function PlanGlyph() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none',
        'aria-hidden': true, focusable: 'false',
      },
      h('path', {
        d: 'M3.4 13.3V2.8M3.4 3.5h8l-1.7 2.7 1.7 2.7h-8',
        stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    /** Quotation mark glyph drawn in currentColor for the selection pill. */
    function QuoteGlyph() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 12, height: 12, fill: 'none',
        'aria-hidden': true, focusable: 'false',
      }, h('path', {
        d: 'M6.4 4.1H3.5v3.4h2.4c0 1.3-.7 2.1-1.9 2.5l.4 1.1c2-.5 3.2-1.9 3.2-4.2V4.1Zm6.1 0H9.6v3.4h2.4c0 1.3-.7 2.1-1.9 2.5l.4 1.1c2-.5 3.2-1.9 3.2-4.2V4.1Z',
        fill: 'currentColor',
      }));
    }

    /** Normalize browser-selected text into a Markdown blockquote-ready string. */
    function normalizeQuoteText(raw) {
      return String(raw || '')
        .replace(/\u00a0/g, ' ')
        .replace(/\r\n?/g, '\n')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }

    /**
     * Read a non-empty selection that lies entirely inside one rendered plan
     * preview, and compute a viewport position near the end of the selection.
     * Only reads the selection; it never changes the document or composer.
     */
    function readPlanSelection(doc, view) {
      const selection = doc.getSelection();
      if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return null;
      const range = selection.getRangeAt(0);
      const text = normalizeQuoteText(selection.toString());
      if (text === '') return null;
      const startElement = range.startContainer.nodeType === 1
        ? range.startContainer : range.startContainer.parentElement;
      const endElement = range.endContainer.nodeType === 1
        ? range.endContainer : range.endContainer.parentElement;
      if (!startElement || !endElement) return null;
      const root = startElement.closest('[data-plan-preview]');
      if (!root || root !== endElement.closest('[data-plan-preview]') || !root.isConnected) return null;
      const bounds = root.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return null;
      const rootStyle = view.getComputedStyle(root);
      if (rootStyle.visibility === 'hidden' || rootStyle.display === 'none') return null;
      const top = Math.max(0, bounds.top);
      const bottom = Math.min(view.innerHeight, bounds.bottom);
      const rects = Array.from(range.getClientRects())
        .filter(rect => rect.width > 0 && rect.height > 0 && rect.bottom > top && rect.top < bottom
          && rect.right > 0 && rect.left < view.innerWidth);
      if (rects.length === 0) return null;
      const firstRect = rects[0];
      const lastRect = rects[rects.length - 1];
      const gap = 8;
      const margin = 8;
      const pillHeight = 32;
      // Half of the widest expected label (English), so the pill stays on screen.
      const halfWidth = 74;
      const anchor = firstRect;
      const center = Math.max(halfWidth + margin, Math.min(anchor.left + anchor.width / 2, view.innerWidth - halfWidth - margin));
      // Prefer the blank band above the first selected line; only when there is
      // no room there, sit below the last line. This never covers selected text.
      const fitsAbove = firstRect.top - gap - pillHeight >= top;
      const placement = fitsAbove ? 'above' : 'below';
      const y = fitsAbove ? firstRect.top - gap : Math.min(lastRect.bottom + gap, bottom - pillHeight - 2);
      return { text, left: center, top: y, placement };
    }

    /**
     * Composer entry point for the built-in plan mode.
     *
     * The host-computed `plan` projection is the single source of truth. This
     * control only renders while the projection exists and plan mode is idle
     * and inactive; the built-in blue Plan chip owns the active/leaving states.
     */
    function PlanEntry({ sessionId, useProjection, t, enterPlan }) {
      const plan = useProjection('plan');
      const active = plan !== undefined && plan.active === true;
      const pending = plan !== undefined && plan.pending === true;
      const [phase, setPhase] = useState('idle');
      const [error, setError] = useState(null);
      const aliveRef = useRef(true);

      useEffect(() => {
        aliveRef.current = true;
        return () => { aliveRef.current = false; };
      }, []);

      // A fresh session gets a fresh control state.
      useEffect(() => {
        setPhase('idle');
        setError(null);
      }, [sessionId]);

      // Once the host projection reflects the entry, the built-in chip takes over.
      useEffect(() => {
        if (phase === 'awaiting' && (active || pending)) setPhase('idle');
      }, [phase, active, pending]);

      // If a successful command never changes the projection, restore the button.
      useEffect(() => {
        if (phase !== 'awaiting') return undefined;
        const timer = setTimeout(() => {
          setPhase(current => current === 'awaiting' ? 'idle' : current);
        }, 1500);
        return () => { clearTimeout(timer); };
      }, [phase]);

      useEffect(() => {
        if (active || pending) setError(null);
      }, [active, pending]);

      if (plan === undefined) return null;
      // Effective target: a pending selection inverts the logged state. Hide
      // while plan mode is active, pending in either direction, or awaiting
      // the projection after a successful admission.
      const target = pending ? !active : active;
      if (target || active || phase === 'awaiting') return null;

      const busy = phase !== 'idle';
      const enter = () => {
        if (busy) return;
        setError(null);
        setPhase('sending');
        Promise.resolve()
          .then(() => enterPlan(sessionId))
          .then((result) => {
            if (!aliveRef.current) return;
            if (!result || result.ok !== true) {
              setPhase('idle');
              const detail = result && result.error;
              setError(detail && detail.message
                ? `${detail.message}${detail.code ? ` (${detail.code})` : ''}`
                : t('mode.failed'));
              return;
            }
            if (result.value === undefined) {
              setPhase('idle');
              setError('unknown command: /plan');
              return;
            }
            setPhase('awaiting');
          }, (reason) => {
            if (!aliveRef.current) return;
            setPhase('idle');
            setError(reason instanceof Error ? reason.message : String(reason));
          });
      };

      return h(React.Fragment, null,
        h('style', null, STYLES),
        h('span', { className: 'dsh-pt-wrap', 'data-plan-toggle-wrap': '' },
          h('button', {
            type: 'button',
            className: 'dsh-pt-trigger',
            'data-plan-toggle': 'enter',
            'aria-label': t('mode.enterAria'),
            title: t('mode.enterTitle'),
            disabled: busy,
            'aria-busy': busy ? 'true' : undefined,
            // Keep the caret in the composer so the user can describe the task immediately.
            onMouseDown: (event) => { event.preventDefault(); },
            onClick: enter,
          },
            h('span', { className: 'dsh-pt-icon', 'aria-hidden': true }, h(PlanGlyph)),
            h('span', { className: 'dsh-pt-label' }, t('mode.label')),
          ),
          error === null
            ? null
            : h('span', {
              className: 'dsh-pt-error', role: 'status', title: error, 'data-plan-toggle-error': '',
            }, t('mode.failed')),
        ),
      );
    }

    /** Document glyph drawn in currentColor, sized for the plan card tile. */
    function PlanDocumentGlyph({ size = 20 }) {
      return h('svg', {
        viewBox: '0 0 20 20', width: size, height: size, fill: 'none',
        'aria-hidden': true, focusable: 'false',
      },
      h('path', {
        d: 'M5.2 2.7h5.9l3.2 3.2v10.4a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1V3.7a1 1 0 0 1 1-1Z',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinejoin: 'round',
      }),
      h('path', {
        d: 'M11.1 2.9v3.1h3.1M6.8 9h5.5M6.8 12h5.5M6.8 15h3.3',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    /**
     * Row in the built-in Environment panel (the screenshot's 环境 card). It is
     * present only while this Session has submitted a plan and always reopens
     * the newest revision of the newest logical plan.
     */
    function PlanPanelRow({ sessionId, useProjection, openPlan, dismissOverlay, t }) {
      const revisions = useProjection(REVISIONS_KEY);
      const plans = revisions && Array.isArray(revisions.plans) ? revisions.plans : [];
      if (plans.length === 0) return null;
      const latest = plans[plans.length - 1];
      const open = () => {
        try {
          openPlan(sessionId, latest.latestCallId, revisions);
          if (typeof dismissOverlay === 'function') dismissOverlay();
        } catch (error) {
          console.error('dsh-plan-workbench: failed to reopen the latest plan', error);
        }
      };
      return h('div', {
        'data-session-panel-row': '',
        'data-plan-panel-row': '',
      },
      h('button', {
        type: 'button',
        'data-row-part': 'body',
        'data-plan-open-latest': '',
        'data-plan-panel-revision': String(latest.revision),
        'aria-label': t('view.open'),
        title: t('view.title', { revision: String(latest.revision) }),
        onClick: open,
      },
        h('span', { 'data-row-part': 'icon', 'aria-hidden': true }, h(PlanDocumentGlyph, { size: 16 })),
        h('span', { 'data-row-part': 'content' }, t('view.open')),
      ),
      h('span', { 'data-row-part': 'trailing', 'aria-hidden': true }, h(ChevronGlyph)),
      );
    }

    function ChevronGlyph() {
      return h('svg', {
        viewBox: '0 0 14 14', width: 14, height: 14, fill: 'none',
        'aria-hidden': true, focusable: 'false',
      }, h('path', {
        d: 'M5.2 3.3 8.9 7l-3.7 3.7',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    /** Find the logical document containing one logged invocation. */
    function planInfoFor(revisions, callId) {
      if (!revisions || !Array.isArray(revisions.plans)) return undefined;
      for (const plan of revisions.plans) {
        if (plan.id === callId || (Array.isArray(plan.callIds) && plan.callIds.includes(callId))) return plan;
      }
      return undefined;
    }

    /** Read the invocation id from a built-in plan resource address; temporary review addresses return undefined. */
    function callIdOfPlanAddress(address) {
      if (typeof address !== 'string') return undefined;
      const match = /^dsh-resource:\/\/plan\/([^?#]+)$/.exec(address);
      if (match === null) return undefined;
      try {
        const parts = match[1].split('/').map(decodeURIComponent);
        if (parts.some(part => part === '')) return undefined;
        if (parts.length === 2) return parts[1];
        if (parts.length === 5 && parts[0] === 'subagent'
          && (parts[3] === 'one-shot' || parts[3] === 'continuable' || parts[3] === 'unknown')) return parts[4];
        return undefined;
      } catch {
        return undefined;
      }
    }

    /** Durable resource address understood by the built-in plan preview. */
    function planAddressFor(sessions, sessionId, callId) {
      const child = typeof sessions.subagentAddress === 'function' ? sessions.subagentAddress(sessionId) : undefined;
      if (child === undefined) {
        return `dsh-resource://plan/${encodeURIComponent(sessionId)}/${encodeURIComponent(callId)}`;
      }
      return `dsh-resource://plan/subagent/${encodeURIComponent(child.parentSessionId)}/${encodeURIComponent(child.childSessionId)}/${encodeURIComponent(child.mode)}/${encodeURIComponent(callId)}`;
    }

    function plainPlanTitle(markdown) {
      const lines = String(markdown || '').split(/\r?\n/);
      for (const raw of lines) {
        const line = raw.trim();
        if (line === '') continue;
        const stripped = line.replace(/^#{1,6}\s+/, '').replace(/[*_`~]/g, '').trim();
        if (stripped !== '') return stripped;
      }
      return 'Plan';
    }

    /**
     * Open the current revision in the single sidebar tab owned by its logical
     * document. Earlier revisions' addresses are replaced in the same pane;
     * extra tabs left by the previous per-invocation behavior are closed.
     */
    function openManagedPlan(ctx, sessionId, callId, revisions) {
      const revisionsService = ctx.sidebarRight;
      const info = planInfoFor(revisions, callId);
      const targetCallId = info === undefined ? callId : info.latestCallId;
      const targetAddress = planAddressFor(ctx.sessions, sessionId, targetCallId);
      const mountedSession = revisionsService.mounted && typeof revisionsService.mounted.getSnapshot === 'function'
        ? revisionsService.mounted.getSnapshot() : undefined;
      const hostSessionId = mountedSession === undefined ? sessionId : mountedSession;
      const tabs = typeof revisionsService.tabsIn === 'function' ? revisionsService.tabsIn(hostSessionId) : [];
      const related = [];
      for (const tab of tabs) {
        if (!tab || tab.kind !== 'plan') continue;
        const existingCallId = callIdOfPlanAddress(tab.contentId);
        if (existingCallId === undefined) continue;
        if (existingCallId === targetCallId
          || (info !== undefined && (existingCallId === info.id || info.callIds.includes(existingCallId)))) {
          related.push(tab);
        }
      }
      const alreadyOpen = related.find(tab => tab.contentId === targetAddress);
      let keeper = alreadyOpen;
      if (keeper === undefined) {
        const activeTab = typeof revisionsService.active === 'function' ? revisionsService.active() : undefined;
        keeper = related.find(tab => activeTab !== undefined && tab.id === activeTab.id)
          ?? related[related.length - 1];
      }
      const openIn = (address, options) => {
        if (typeof revisionsService.openResourceIn === 'function') revisionsService.openResourceIn(hostSessionId, address, options);
        else revisionsService.openResource(address, options);
      };
      const closeExtra = (keeperId) => {
        if (typeof revisionsService.closeIn !== 'function') return;
        for (const tab of related) {
          if (tab.id === keeperId) continue;
          try { revisionsService.closeIn(hostSessionId, tab.id); } catch { /* A closing pane releases the resource itself. */ }
        }
      };
      if (alreadyOpen !== undefined) {
        openIn(targetAddress);
        closeExtra(alreadyOpen.id);
        return;
      }
      if (keeper !== undefined) {
        openIn(targetAddress, { replaceTab: keeper.id });
        closeExtra(keeper.id);
        return;
      }
      openIn(targetAddress);
    }

    /**
     * One persistent artifact card per logical plan, anchored at the first
     * submission. Later revisions update this same card's title and version
     * instead of adding cards to later turns.
     */
    function PlanCards({ turn, usePlans, useProjection, openPlan, t }) {
      const plans = usePlans(String(turn.turn));
      const revisions = useProjection(REVISIONS_KEY);
      if (plans === undefined || plans.length === 0 || revisions === undefined) return null;
      const cards = [];
      const seen = new Set();
      for (const plan of plans) {
        if (!plan || typeof plan.callId !== 'string') continue;
        const info = planInfoFor(revisions, plan.callId);
        if (info !== undefined) {
          // Only the first invocation owns the card; later submissions are revisions of it.
          if (plan.callId !== info.id || seen.has(info.id)) continue;
          seen.add(info.id);
          cards.push({
            key: info.id,
            callId: info.latestCallId,
            title: info.latestTitle || plan.title,
            revision: info.revision,
          });
        } else {
          if (seen.has(plan.callId)) continue;
          seen.add(plan.callId);
          cards.push({ key: plan.callId, callId: plan.callId, title: plan.title, revision: 1 });
        }
      }
      if (cards.length === 0) return null;
      return h(React.Fragment, null,
        h('style', null, STYLES),
        h('div', { className: 'dsh-pt-cards', 'data-plan-artifacts': '', 'data-plan-revisions': '' },
          cards.map(card => h('button', {
            key: card.key,
            type: 'button',
            className: 'dsh-pt-card',
            'data-plan-card': card.callId,
            'data-plan-root': card.key,
            'data-plan-revision': String(card.revision),
            'aria-label': card.revision > 1
              ? t('card.openNamedRevised', { title: card.title, revision: String(card.revision) })
              : t('card.openNamed', { title: card.title }),
            onClick: () => { openPlan(card.callId, revisions); },
          },
          h('span', { className: 'dsh-pt-cardIcon', 'aria-hidden': true }, h(PlanDocumentGlyph)),
          h('span', { className: 'dsh-pt-cardDetails' },
            h('span', { className: 'dsh-pt-cardTitle' }, card.title),
            h('span', {
              className: card.revision > 1 ? 'dsh-pt-cardMeta dsh-pt-cardMetaRevised' : 'dsh-pt-cardMeta',
              'aria-live': card.revision > 1 ? 'polite' : undefined,
            }, card.revision > 1
              ? t('card.revised', { revision: String(card.revision) })
              : t('card.kind')),
          ),
          h('span', { className: 'dsh-pt-cardOpen' }, t('card.open')),
          )),
        ),
      );
    }

    /**
     * The review strip's opener. Preserves the built-in automatic open for each
     * new submission, but routes every revision to the one managed plan tab.
     */
    function PlanReviewLink({ review, requestKey, useProjection, useSidebarMounted, openReview, t }) {
      const revisions = useProjection(REVISIONS_KEY);
      const mounted = useSidebarMounted(session => session !== undefined);
      const identity = review === undefined
        ? `review:${String(requestKey)}`
        : review.callId === undefined ? `review:${String(requestKey)}` : `call:${String(review.callId)}`;
      const openedRef = useRef(null);
      const open = () => {
        try {
          openReview(review, requestKey, revisions);
          return true;
        } catch (error) {
          console.error('dsh-plan-workbench: failed to open plan', error);
          return false;
        }
      };
      useEffect(() => {
        if (openedRef.current === identity || !mounted || revisions === undefined || review === undefined) return;
        openedRef.current = identity;
        if (!open()) openedRef.current = null;
      }, [identity, mounted, revisions, review]);
      return h(React.Fragment, null,
        h('style', null, STYLES),
        h('button', {
          type: 'button',
          className: 'dsh-pt-reviewLink',
          title: t('review.open'),
          'aria-label': t('review.open'),
          'data-plan-revision-open': '',
          onClick: () => { open(); },
        },
        t('review.full'),
        h('span', { className: 'dsh-pt-reviewChevron', 'aria-hidden': true }, h(ChevronGlyph)),
        ),
      );
    }

    /**
     * Floating "Quote" action for a text selection inside a rendered plan
     * document in the right sidebar. It inserts the selected text through the
     * built-in composer quote node only: no guidance, rewrite, or automatic
     * submission is added. The user writes their own feedback beside the quote.
     *
     * The document selection stays native and untouched until the user clicks.
     * No action appears for normal chat, editors, or non-plan documents, or
     * while a pending review/question owns the composer.
     */
    function PlanQuoteControl({ sessionId, pendingInteractions, inputActions, useInput, useAccess, useDocumentPortal, t }) {
      const Portal = useDocumentPortal();
      const phase = useInput(s => s.phase);
      const canPrompt = useAccess('session/prompt');
      const [quote, setQuote] = useState(null);
      const [failure, setFailure] = useState(null);
      const quoteRef = useRef(null);
      const failureTimer = useRef(null);
      const surfaceRef = useRef(null);
      const readPending = () => {
        try {
          return pendingInteractions && typeof pendingInteractions.getSnapshot === 'function'
            ? pendingInteractions.getSnapshot().get(sessionId) : undefined;
        } catch {
          return undefined;
        }
      };
      const [pending, setPending] = useState(readPending);

      useEffect(() => {
        if (!pendingInteractions || typeof pendingInteractions.subscribe !== 'function') return undefined;
        const sync = () => {
          let next;
          try {
            next = pendingInteractions.getSnapshot().get(sessionId);
          } catch {
            return;
          }
          setPending(next);
        };
        sync();
        return pendingInteractions.subscribe(sync);
      }, [pendingInteractions, sessionId]);

      const composerAvailable = !(pending !== undefined && (pending.kind === 'plan-review' || pending.kind === 'question'));

      useEffect(() => {
        const doc = document;
        const view = window;
        let frame;
        let disposed = false;
        let pointerSelecting = false;
        const clearFailure = () => {
          if (failureTimer.current !== null) {
            clearTimeout(failureTimer.current);
            failureTimer.current = null;
          }
          setFailure(null);
        };
        const setCurrent = (next) => {
          const previous = quoteRef.current;
          if (previous === null && next === null) return;
          if (previous !== null && next !== null && previous.text === next.text
            && previous.left === next.left && previous.top === next.top
            && previous.placement === next.placement) return;
          quoteRef.current = next;
          setQuote(next);
        };
        const refresh = () => {
          frame = undefined;
          if (disposed) return;
          const next = readPlanSelection(doc, view);
          if (next !== null) clearFailure();
          setCurrent(next);
        };
        const schedule = () => {
          if (frame === undefined) frame = view.requestAnimationFrame(refresh);
        };
        const insideSurface = target => surfaceRef.current !== null
          && target !== null && typeof target === 'object'
          && (surfaceRef.current === target || surfaceRef.current.contains(target));
        const onSelectionChange = () => {
          if (!pointerSelecting) schedule();
        };
        const onPointerDown = (event) => {
          if (insideSurface(event.target)) return;
          clearFailure();
          pointerSelecting = event.button === 0;
          setCurrent(null);
        };
        const onPointerUp = () => {
          if (!pointerSelecting) return;
          pointerSelecting = false;
          schedule();
        };
        const cancel = () => {
          pointerSelecting = false;
          setCurrent(null);
        };
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return;
          cancel();
          clearFailure();
        };
        const onScroll = () => {
          if (!pointerSelecting) schedule();
        };
        const onResize = () => {
          if (!pointerSelecting) schedule();
        };
        doc.addEventListener('selectionchange', onSelectionChange);
        doc.addEventListener('pointerdown', onPointerDown, true);
        doc.addEventListener('pointerup', onPointerUp, true);
        doc.addEventListener('pointercancel', cancel, true);
        doc.addEventListener('keydown', onKeyDown, true);
        doc.addEventListener('scroll', onScroll, true);
        view.addEventListener('resize', onResize);
        view.addEventListener('blur', cancel);
        return () => {
          disposed = true;
          if (frame !== undefined) view.cancelAnimationFrame(frame);
          if (failureTimer.current !== null) {
            clearTimeout(failureTimer.current);
            failureTimer.current = null;
          }
          doc.removeEventListener('selectionchange', onSelectionChange);
          doc.removeEventListener('pointerdown', onPointerDown, true);
          doc.removeEventListener('pointerup', onPointerUp, true);
          doc.removeEventListener('pointercancel', cancel, true);
          doc.removeEventListener('keydown', onKeyDown, true);
          doc.removeEventListener('scroll', onScroll, true);
          view.removeEventListener('resize', onResize);
          view.removeEventListener('blur', cancel);
        };
      }, []);

      const fail = (current) => {
        quoteRef.current = null;
        setQuote(null);
        setFailure({ left: current.left, top: current.top, placement: current.placement });
        if (failureTimer.current !== null) clearTimeout(failureTimer.current);
        failureTimer.current = setTimeout(() => {
          failureTimer.current = null;
          setFailure(null);
        }, 5000);
      };

      const insertSelectedQuote = () => {
        const current = quoteRef.current;
        const api = inputActions;
        if (current === null || !api) return;
        let inserted = false;
        try {
          inserted = api.insertQuote(current.text);
        } catch (error) {
          console.error('dsh-plan-workbench: failed to insert plan quote', error);
        }
        if (!inserted) {
          fail(current);
          return;
        }
        if (failureTimer.current !== null) {
          clearTimeout(failureTimer.current);
          failureTimer.current = null;
        }
        setFailure(null);
        const selection = window.getSelection();
        if (selection) selection.removeAllRanges();
        quoteRef.current = null;
        setQuote(null);
      };

      const editable = phase === 'plain' && canPrompt !== false && composerAvailable;
      const shown = editable ? quote : null;
      const shownFailure = editable ? failure : null;
      if (shown === null && shownFailure === null) return null;
      const placementTransform = placement => placement === 'above' ? 'translate(-50%, -100%)' : 'translate(-50%, 0)';
      return h(Portal, null,
        h('style', null, STYLES),
        shown !== null
          ? h('div', {
            className: 'dsh-pt-quote',
            ref: surfaceRef,
            'data-plan-quote-surface': '',
            style: { left: `${shown.left}px`, top: `${shown.top}px`, transform: placementTransform(shown.placement) },
          }, h('button', {
            type: 'button',
            className: 'dsh-pt-quote-action',
            'data-plan-quote-action': '',
            title: t('quote.title'),
            'aria-label': t('quote.action'),
            // Keep the native text selection and composer caret intact.
            onPointerDown: (event) => { event.preventDefault(); },
            onMouseDown: (event) => { event.preventDefault(); },
            onClick: insertSelectedQuote,
          },
          h('span', { className: 'dsh-pt-quote-glyph', 'aria-hidden': true }, h(QuoteGlyph)),
          t('quote.action'),
          ))
          : h('div', {
            className: 'dsh-pt-quote-error',
            role: 'alert',
            'data-plan-quote-error': '',
            style: { left: `${shownFailure.left}px`, top: `${shownFailure.top}px`, transform: placementTransform(shownFailure.placement) },
          }, t('quote.failed')),
      );
    }

    // ---------------------------------------------------------------------
    // Plan document view: a small, safely escaped GFM subset rendered with
    // React elements (no raw HTML), plus the implementation controls and todo.

    const TODO_HEADING_RE = /(todo|to-do|checklist|待办|实施清单|实现清单|执行清单|任务清单|任务列表|行动清单|工作清单|检查清单)/i;
    const ACTION_HEADING_RE = /(实施|实现|步骤|任务|执行|改动|修改|变更|迁移|落地|计划|方案|todo|task|step|implement|plan|change|rollout|work)/i;
    const NON_ACTION_HEADING_RE = /(背景|目标|风险|假设|约束|非目标|概述|总览|context|background|goal|risk|assum|scope|overview)/i;

    function isFenceStart(line) {
      return /^ {0,3}(`{3,}|~{3,})/.test(line);
    }

    function isHorizontalRule(line) {
      return /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/.test(line);
    }

    function parseListMarker(line) {
      const match = /^( *)([-+*]|(\d{1,9})[.)])[ \t]+(.*)$/.exec(line);
      if (match === null) return null;
      return { indent: match[1].length, marker: match[2], number: match[3], text: match[4] };
    }

    function splitMarkdownTableRow(line) {
      let value = line.trim();
      if (value.startsWith('|')) value = value.slice(1);
      if (value.endsWith('|') && !value.endsWith('\\|')) value = value.slice(0, -1);
      const cells = [];
      let current = '';
      for (let index = 0; index < value.length; index++) {
        const ch = value[index];
        if (ch === '\\' && value[index + 1] === '|') { current += '|'; index += 1; }
        else if (ch === '|') { cells.push(current.trim()); current = ''; }
        else current += ch;
      }
      cells.push(current.trim());
      return cells;
    }

    function parseTableDelimiter(line) {
      if (!line.includes('|')) return null;
      const cells = splitMarkdownTableRow(line);
      if (cells.length === 0 || !cells.every(cell => /^:?-+:?$/.test(cell.replace(/[ \t]+/g, '')))) return null;
      return cells.map((cell) => {
        const value = cell.replace(/[ \t]+/g, '');
        if (value.startsWith(':') && value.endsWith(':')) return 'center';
        if (value.endsWith(':')) return 'right';
        return 'left';
      });
    }

    function isMarkdownTableStart(lines, index) {
      if (index + 1 >= lines.length || !lines[index].includes('|')) return false;
      const align = parseTableDelimiter(lines[index + 1]);
      return align !== null && align.length === splitMarkdownTableRow(lines[index]).length;
    }

    function startsMarkdownBlock(lines, index) {
      const line = lines[index];
      if (line === undefined || line.trim() === '') return true;
      if (isFenceStart(line) || isHorizontalRule(line) || parseListMarker(line) !== null || /^ {0,3}>/.test(line)) return true;
      if (/^ {0,3}#{1,6}(?:[ \t]|$)/.test(line)) return true;
      return isMarkdownTableStart(lines, index);
    }

    function parseMarkdownList(lines, start) {
      const first = parseListMarker(lines[start]);
      const baseIndent = first.indent;
      const items = [];
      let index = start;
      while (index < lines.length) {
        const line = lines[index];
        if (line.trim() === '') {
          let nextIndex = index + 1;
          while (nextIndex < lines.length && lines[nextIndex].trim() === '') nextIndex += 1;
          const nextMarker = nextIndex < lines.length ? parseListMarker(lines[nextIndex]) : null;
          if (nextMarker !== null && nextMarker.indent >= baseIndent) { index = nextIndex; continue; }
          break;
        }
        const marker = parseListMarker(line);
        if (marker !== null) {
          if (marker.indent < baseIndent) break;
          let raw = marker.text;
          let checked;
          const task = /^\[([ xX])\](?:[ \t]+(.*)|$)/.exec(raw);
          if (task !== null) {
            checked = task[1].toLowerCase() === 'x';
            raw = task[2] || '';
          }
          items.push({
            indent: marker.indent,
            depth: Math.max(0, Math.floor((marker.indent - baseIndent) / 2)),
            ordered: marker.number !== undefined,
            marker: marker.number !== undefined ? `${marker.number}.` : '',
            text: raw,
            checked,
          });
          index += 1;
          continue;
        }
        if (/^[ \t]+/.test(line) && items.length > 0 && !isFenceStart(line) && !isHorizontalRule(line)) {
          const last = items[items.length - 1];
          last.text += `${last.text === '' ? '' : ' '}${line.trim()}`;
          index += 1;
          continue;
        }
        break;
      }
      return { block: { type: 'list', items, task: items.some(item => item.checked !== undefined) }, next: index };
    }

    function parseMarkdownBlocks(lines) {
      const blocks = [];
      let index = 0;
      while (index < lines.length) {
        const line = lines[index];
        if (line.trim() === '') { index += 1; continue; }
        const fence = /^ {0,3}(`{3,}|~{3,})[ \t]*([^\s`]*)/.exec(line);
        if (fence !== null) {
          const fenceChar = fence[1][0];
          const fenceLength = fence[1].length;
          const codeLines = [];
          let cursor = index + 1;
          while (cursor < lines.length) {
            const trimmed = lines[cursor].trim();
            if (trimmed.length >= fenceLength && trimmed.split('').every(ch => ch === fenceChar)) { cursor += 1; break; }
            codeLines.push(lines[cursor]);
            cursor += 1;
          }
          blocks.push({ type: 'code', lang: fence[2] || '', code: codeLines.join('\n') });
          index = cursor;
          continue;
        }
        const heading = /^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec(line);
        if (heading !== null) {
          const text = (heading[2] || '').replace(/[ \t]+#+[ \t]*$/, '').trim();
          blocks.push({ type: 'heading', level: heading[1].length, text });
          index += 1;
          continue;
        }
        if (isHorizontalRule(line)) { blocks.push({ type: 'hr' }); index += 1; continue; }
        if (/^ {0,3}>/.test(line)) {
          const inner = [];
          while (index < lines.length && /^ {0,3}>/.test(lines[index])) {
            inner.push(lines[index].replace(/^ {0,3}> ?/, ''));
            index += 1;
          }
          blocks.push({ type: 'blockquote', blocks: parseMarkdownBlocks(inner) });
          continue;
        }
        if (isMarkdownTableStart(lines, index)) {
          const header = splitMarkdownTableRow(line);
          const align = parseTableDelimiter(lines[index + 1]);
          const rows = [];
          let cursor = index + 2;
          while (cursor < lines.length && lines[cursor].trim() !== '' && lines[cursor].includes('|') && !startsMarkdownBlock(lines, cursor)) {
            const cells = splitMarkdownTableRow(lines[cursor]);
            rows.push(header.map((_, column) => cells[column] || ''));
            cursor += 1;
          }
          blocks.push({ type: 'table', header, align, rows });
          index = cursor;
          continue;
        }
        if (parseListMarker(line) !== null) {
          const parsed = parseMarkdownList(lines, index);
          blocks.push(parsed.block);
          index = parsed.next;
          continue;
        }
        const paragraph = [];
        while (index < lines.length && lines[index].trim() !== '' && !startsMarkdownBlock(lines, index)) {
          paragraph.push(lines[index].trim());
          index += 1;
        }
        if (paragraph.length === 0) { index += 1; continue; }
        blocks.push({ type: 'paragraph', text: paragraph.join('\n') });
      }
      return blocks;
    }

    function safeMarkdownHref(destination) {
      try {
        const parsed = new URL(destination);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:') return parsed.href;
      } catch { /* Relative paths and raw text stay plain text. */ }
      return undefined;
    }

    function findInlineClose(text, delimiter, from) {
      let index = from;
      while (true) {
        index = text.indexOf(delimiter, index);
        if (index === -1) return -1;
        if (index > from && !/\s/.test(text[index - 1])) {
          let slashes = 0;
          for (let cursor = index - 1; cursor >= 0 && text[cursor] === '\\'; cursor--) slashes += 1;
          if (slashes % 2 === 0) return index;
        }
        index += delimiter.length;
      }
    }

    /** Render inline Markdown as React nodes; every literal string stays escaped. */
    function renderMarkdownInline(text, keyPrefix, depth = 0) {
      if (depth > 10) return [text];
      const output = [];
      let buffer = '';
      let counter = 0;
      let index = 0;
      const flush = () => { if (buffer !== '') { output.push(buffer); buffer = ''; } };
      const push = (element) => { flush(); output.push(element); };
      const nextKey = () => `${keyPrefix}-${counter++}`;
      while (index < text.length) {
        const ch = text[index];
        if (ch === '\\' && index + 1 < text.length && /[\\`*_{}[\]()#+\-.!|>~]/.test(text[index + 1])) {
          buffer += text[index + 1];
          index += 2;
          continue;
        }
        if (ch === '\n') { buffer += ' '; index += 1; continue; }
        if (ch === '`') {
          let run = 1;
          while (text[index + run] === '`') run += 1;
          const marker = '`'.repeat(run);
          const close = text.indexOf(marker, index + run);
          if (close !== -1) {
            let code = text.slice(index + run, close);
            if (/^ .* $/.test(code) && code.trim() !== '') code = code.slice(1, -1);
            push(h('code', { key: nextKey(), className: 'dsh-pt-md-code' }, code));
            index = close + run;
            continue;
          }
          buffer += marker;
          index += run;
          continue;
        }
        const pair = text.slice(index, index + 2);
        if ((pair === '**' || pair === '__' || pair === '~~') && index + 2 < text.length && !/\s/.test(text[index + 2])) {
          const close = findInlineClose(text, pair, index + 2);
          if (close > index + 2) {
            const tag = pair === '~~' ? 'del' : 'strong';
            push(h(tag, { key: nextKey(), className: pair === '~~' ? 'dsh-pt-md-del' : 'dsh-pt-md-strong' },
              renderMarkdownInline(text.slice(index + 2, close), `${keyPrefix}-${counter++}`, depth + 1)));
            index = close + 2;
            continue;
          }
        }
        if (ch === '*' || ch === '_') {
          const previous = index > 0 ? text[index - 1] : '';
          const next = text[index + 1] || '';
          const allowed = next !== '' && !/\s/.test(next) && (ch === '*' || !/[A-Za-z0-9]/.test(previous));
          let close = allowed ? findInlineClose(text, ch, index + 1) : -1;
          while (close !== -1 && ch === '_' && /[A-Za-z0-9]/.test(text[close + 1] || '')) close = findInlineClose(text, ch, close + 1);
          if (close > index + 1) {
            push(h('em', { key: nextKey(), className: 'dsh-pt-md-em' },
              renderMarkdownInline(text.slice(index + 1, close), `${keyPrefix}-${counter++}`, depth + 1)));
            index = close + 1;
            continue;
          }
        }
        if (ch === '[' || (ch === '!' && text[index + 1] === '[')) {
          const image = ch === '!';
          const open = index + (image ? 1 : 0);
          const labelEnd = text.indexOf('](', open + 1);
          const destinationEnd = labelEnd === -1 ? -1 : text.indexOf(')', labelEnd + 2);
          if (labelEnd !== -1 && destinationEnd !== -1) {
            const label = text.slice(open + 1, labelEnd);
            let destination = text.slice(labelEnd + 2, destinationEnd).trim();
            if (destination.startsWith('<') && destination.endsWith('>')) destination = destination.slice(1, -1);
            const href = label.trim() === '' ? undefined : safeMarkdownHref(destination);
            if (href !== undefined) {
              push(h('a', { key: nextKey(), className: 'dsh-pt-md-link', href, target: '_blank', rel: 'noopener noreferrer' },
                renderMarkdownInline(label, `${keyPrefix}-${counter++}`, depth + 1)));
              index = destinationEnd + 1;
              continue;
            }
          }
        }
        if (ch === '<') {
          const auto = /^<((?:https?:\/\/|mailto:)[^<>\s]+)>/.exec(text.slice(index));
          if (auto !== null) {
            const href = safeMarkdownHref(auto[1]);
            if (href !== undefined) {
              push(h('a', { key: nextKey(), className: 'dsh-pt-md-link', href, target: '_blank', rel: 'noopener noreferrer' }, auto[1]));
              index += auto[0].length;
              continue;
            }
          }
        }
        buffer += ch;
        index += 1;
      }
      flush();
      return output;
    }

    /** Plain text for derived checklist items and heading matching. */
    function plainInlineText(text) {
      return String(text || '')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/~~([^~]+)~~/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\\([\\`*_{}[\]()#+\-.!|>~])/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function derivePlanChecklist(blocks) {
      let heading = '';
      let best = null;
      for (const block of blocks) {
        if (block.type === 'heading') { heading = plainInlineText(block.text); continue; }
        if (block.type !== 'list' || block.task) continue;
        const items = block.items.filter(item => item.depth === 0).map(item => plainInlineText(item.text)).filter(Boolean);
        if (items.length === 0) continue;
        let score = block.items.some(item => item.ordered) ? 2 : 1;
        if (items.length >= 2) score += 1;
        if (ACTION_HEADING_RE.test(heading) && !NON_ACTION_HEADING_RE.test(heading)) score += 3;
        else if (NON_ACTION_HEADING_RE.test(heading)) score -= 2;
        if (best === null || score > best.score || (score === best.score && items.length > best.items.length)) best = { score, items };
      }
      if (best !== null && best.score > 0) return best.items.slice(0, 40).map(content => ({ content, status: 'pending' }));
      return blocks
        .filter(block => block.type === 'heading' && block.level >= 2 && block.level <= 4)
        .map(block => plainInlineText(block.text))
        .filter(text => text !== '' && !NON_ACTION_HEADING_RE.test(text))
        .slice(0, 20)
        .map(content => ({ content, status: 'pending' }));
    }

    /**
     * Parse a plan once: visible document blocks plus the checklist that seeds
     * the live todo footer. A final Markdown task list is moved to the footer;
     * plans without one derive checklist entries from their implementation list.
     */
    function parsePlanDocument(markdown) {
      const blocks = parseMarkdownBlocks(String(markdown || '').replace(/\r\n?/g, '\n').split('\n'));
      const checklist = [];
      const hidden = new Set();
      for (let index = 0; index < blocks.length; index++) {
        const block = blocks[index];
        if (block.type !== 'list' || !block.task) continue;
        hidden.add(index);
        const previous = blocks[index - 1];
        if (previous !== undefined && previous.type === 'heading' && TODO_HEADING_RE.test(plainInlineText(previous.text))) hidden.add(index - 1);
        for (const item of block.items) {
          if (item.checked === undefined) continue;
          const content = plainInlineText(item.text);
          // Plan text is only a proposal. A checkbox written in the original
          // plan is not evidence of completed work; execution starts pending
          // until the real todo_write tool reports progress.
          if (content !== '') checklist.push({ content, status: 'pending' });
        }
      }
      const seed = checklist.length > 0 ? checklist : derivePlanChecklist(blocks);
      return { blocks: blocks.filter((_, index) => !hidden.has(index)), checklist: seed.slice(0, 80) };
    }

    function MarkdownCodeBlock({ lang, code, labels }) {
      const [copied, setCopied] = useState(false);
      const timer = useRef(null);
      useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);
      const copy = () => {
        const clipboard = globalThis.navigator && globalThis.navigator.clipboard;
        if (!clipboard || typeof clipboard.writeText !== 'function') return;
        Promise.resolve(clipboard.writeText(code)).then(() => {
          setCopied(true);
          if (timer.current !== null) clearTimeout(timer.current);
          timer.current = setTimeout(() => { timer.current = null; setCopied(false); }, 1600);
        }, () => {});
      };
      return h('div', { className: 'dsh-pt-md-preWrap' },
        h('div', { className: 'dsh-pt-md-preHead' },
          h('span', null, lang || 'text'),
          h('button', {
            type: 'button', className: 'dsh-pt-md-copy', onClick: copy,
            'aria-label': copied ? labels.copied : labels.copy,
          }, copied ? labels.copied : labels.copy),
        ),
        h('pre', { className: 'dsh-pt-md-pre' }, h('code', null, code)),
      );
    }

    function renderMarkdownBlocks(blocks, prefix, labels) {
      return blocks.map((block, index) => {
        const key = `${prefix}-${index}`;
        switch (block.type) {
          case 'heading': {
            const level = Math.max(1, Math.min(6, block.level));
            return h(`h${level}`, { key, className: `dsh-pt-md-h dsh-pt-md-h${level}` }, renderMarkdownInline(block.text, key));
          }
          case 'paragraph':
            return h('p', { key, className: 'dsh-pt-md-p' }, renderMarkdownInline(block.text, key));
          case 'hr':
            return h('hr', { key, className: 'dsh-pt-md-hr' });
          case 'code':
            return h(MarkdownCodeBlock, { key, lang: block.lang, code: block.code, labels });
          case 'blockquote':
            return h('blockquote', { key, className: 'dsh-pt-md-quote' }, renderMarkdownBlocks(block.blocks, `${key}-bq`, labels));
          case 'list':
            return h('ul', { key, className: 'dsh-pt-md-list' },
              block.items.map((item, itemIndex) => h('li', {
                key: `${key}-li-${itemIndex}`,
                className: 'dsh-pt-md-li',
                style: item.depth > 0 ? { marginLeft: `${item.depth * 18}px` } : undefined,
              },
                h('span', { className: 'dsh-pt-md-marker', 'aria-hidden': true }, item.ordered ? item.marker : '•'),
                h('span', { className: 'dsh-pt-md-liText' }, renderMarkdownInline(item.text, `${key}-li-${itemIndex}-t`)),
              )),
            );
          case 'table':
            return h('div', { key, className: 'dsh-pt-md-tableWrap' },
              h('table', { className: 'dsh-pt-md-table' },
                h('thead', null, h('tr', null, block.header.map((cell, column) => h('th', {
                  key: `${key}-th-${column}`, scope: 'col',
                  style: { textAlign: block.align[column] || 'left' },
                }, renderMarkdownInline(cell, `${key}-th-${column}-t`))))),
                block.rows.length === 0 ? null : h('tbody', null, block.rows.map((row, rowIndex) => h('tr', { key: `${key}-tr-${rowIndex}` },
                  row.map((cell, column) => h('td', {
                    key: `${key}-td-${rowIndex}-${column}`,
                    style: { textAlign: block.align[column] || 'left' },
                  }, renderMarkdownInline(cell, `${key}-td-${rowIndex}-${column}-t`)))))),
              ),
            );
          default:
            return null;
        }
      });
    }

    // ---------------------------------------------------------------------
    // Implementation controls and the live checklist at the end of the plan.

    function PlayGlyph() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'currentColor', 'aria-hidden': true },
        h('path', { d: 'M4.7 3.1v9.8L12.6 8 4.7 3.1Z' }));
    }

    function SpinnerGlyph() {
      return h('svg', { className: 'dsh-pt-spin', viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 8, cy: 8, r: 5.8, stroke: 'currentColor', strokeWidth: 1.6, strokeOpacity: 0.28 }),
        h('path', { d: 'M8 2.2a5.8 5.8 0 0 1 5.8 5.8', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }));
    }

    function TodoStatusIcon({ status }) {
      if (status === 'completed') {
        return h('span', { className: 'dsh-pt-todoIcon', 'aria-hidden': true },
          h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none' },
            h('circle', { cx: 8, cy: 8, r: 6, stroke: 'currentColor', strokeWidth: 1.4 }),
            h('path', { d: 'M5.1 8.2 7.1 10.2 11 6.1', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' })));
      }
      if (status === 'in_progress') {
        return h('span', { className: 'dsh-pt-todoIcon', 'aria-hidden': true },
          h('svg', { className: 'dsh-pt-spin', viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none' },
            h('circle', { cx: 8, cy: 8, r: 6, stroke: 'currentColor', strokeWidth: 1.5, strokeOpacity: 0.28 }),
            h('path', { d: 'M8 2a6 6 0 0 1 6 6', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' })));
      }
      return h('span', { className: 'dsh-pt-todoIcon', 'aria-hidden': true },
        h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none' },
          h('circle', { cx: 8, cy: 8, r: 6, stroke: 'currentColor', strokeWidth: 1.4 })));
    }

    function planTodoStatus(status) {
      return status === 'completed' || status === 'in_progress' ? status : 'pending';
    }

    /**
     * Footer checklist. Items come from the plan before implementation; after
     * todo_write starts reporting, the same rows are driven by planTodos and
     * change status live (pending circle, spinning in-progress, completed tick).
     */
    function PlanTodos({ items, live, t }) {
      const completed = items.filter(item => planTodoStatus(item.status) === 'completed').length;
      return h('section', {
        className: 'dsh-pt-todos',
        'data-plan-todo-section': '',
        'data-plan-todos-live': live ? 'true' : 'false',
        'aria-label': t('todo.title'),
      },
      h('div', { className: 'dsh-pt-todosHead' },
        h('h2', { className: 'dsh-pt-todosTitle' }, t('todo.title')),
        h('span', { className: 'dsh-pt-todosCount', 'aria-live': 'polite', 'data-plan-todo-count': '' },
          t('todo.count', { done: String(completed), total: String(items.length) })),
      ),
      h('ul', { className: 'dsh-pt-todoList' },
        items.map((item, index) => {
          const status = planTodoStatus(item.status);
          return h('li', {
            key: `todo-${index}`,
            className: 'dsh-pt-todo',
            'data-plan-todo-status': status,
          },
          h(TodoStatusIcon, { status }),
          h('span', { className: 'dsh-pt-todoText' }, item.content),
          status === 'in_progress'
            ? h('span', { className: 'dsh-pt-todoState', 'aria-hidden': true }, t('todo.statusInProgress'))
            : null,
          h('span', { className: 'dsh-pt-srOnly', role: 'status', 'aria-live': 'polite' },
            status === 'completed' ? t('todo.statusCompleted') : status === 'in_progress' ? t('todo.statusInProgress') : t('todo.statusPending')),
          );
        }),
      ),
      live ? null : h('p', { className: 'dsh-pt-todoHint' }, t('todo.hint')),
      );
    }

    /**
     * Match the pending built-in plan-review request to the document on screen.
     * Only its own approve answer is returned; the plugin never invents labels
     * or approves a review belonging to something else.
     */
    function planReviewApprovalFor(pending, target) {
      if (pending === undefined || pending === null || pending.kind !== 'plan-review') return undefined;
      const questions = pending.questions;
      if (!Array.isArray(questions) || questions.length !== 1) return undefined;
      const question = questions[0];
      const intent = question && question.intent;
      if (!intent || intent.kind !== 'plan-review' || typeof intent.approve !== 'string') return undefined;
      if (typeof question.detail === 'string' && typeof target.markdown === 'string' && question.detail !== target.markdown) return undefined;
      if (!target.temporary) {
        if (target.callId !== undefined && intent.callId !== undefined && intent.callId !== target.callId) return undefined;
        if (target.callId !== undefined && intent.callId === undefined && typeof question.detail !== 'string') return undefined;
      }
      const options = Array.isArray(question.options) ? question.options : [];
      const option = options.find(candidate => candidate && candidate.label === intent.approve);
      if (option === undefined) return undefined;
      const answerId = typeof question.id === 'string' && question.id !== '' ? question.id : (typeof intent?.id === 'string' ? intent.id : 'plan-review');
      return { id: answerId, label: option.label };
    }

    function planStartErrorText(t, action) {
      const detail = action && typeof action.detail === 'string' ? action.detail : '';
      switch (action && action.code) {
        case 'approve': return t('exec.errorApprove');
        case 'exit': return t('exec.errorExit', { message: detail });
        case 'send': return t('exec.errorSend', { message: detail });
        case 'busy': return t('exec.errorBusy');
        default: return t('exec.errorGeneric', { message: detail });
      }
    }

    function planFailureText(t, temporary, resource) {
      if (temporary) return t('doc.expired');
      if (resource.status === 'none') return t('doc.unavailable');
      if (resource.status === 'failed') {
        const failure = resource.failure;
        if (failure && failure.code === 'plan/invalid-address') return t('doc.invalidAddress');
        if (failure && failure.code === 'plan/not-found') return t('doc.notFound');
        return t('doc.failed');
      }
      return t('doc.loading');
    }

    /**
     * Enhanced plan document in the right sidebar: renders the logged plan
     * Markdown, a primary execution action for the newest version, and the
     * implementation checklist whose statuses follow todo_write live.
     *
     * It shadows only the built-in ui-plan body renderer. Titles, resources,
     * cards, quoting, and the built-in review panel remain untouched.
     */
    function PlanPreviewEnhanced({ sessionId, useTabInfo, useResource, useProjection, useSession, usePlanPending, startPlan, t }) {
      const tabInfo = useTabInfo();
      const address = tabInfo.tab.navigation.address;
      const params = tabInfo.tab.navigation.params;
      const temporary = typeof address === 'string' && address.startsWith('dsh-resource://plan-review/');
      const resource = useResource(address);
      const revisions = useProjection(REVISIONS_KEY);
      const planProjection = useProjection('plan');
      const progress = useProjection(PLAN_TODOS_KEY);
      const pending = usePlanPending ? usePlanPending(map => map && typeof map.get === 'function' ? map.get(sessionId) : undefined) : undefined;
      const running = useSession ? useSession(session => session && session.running === true) === true : false;
      const plan = temporary
        ? (params !== undefined && params !== null && 'planReview' in params ? params.planReview : undefined)
        : resource.value;
      const callId = !temporary && plan !== undefined && typeof plan.callId === 'string' ? plan.callId : undefined;
      const markdown = plan !== undefined && typeof plan.markdown === 'string' ? plan.markdown : '';
      const parsed = useMemo(() => parsePlanDocument(markdown), [markdown]);
      const codeLabels = useMemo(() => ({ copy: t('doc.copy'), copied: t('doc.copied') }), [t]);
      const [action, setAction] = useState({ phase: 'idle', code: null, detail: null });

      useEffect(() => {
        setAction({ phase: 'idle', code: null, detail: null });
      }, [sessionId, callId]);

      const planActive = planProjection !== undefined && planProjection.active === true;
      const transitioning = planProjection !== undefined && planProjection.pending === true;
      useEffect(() => {
        if (action.phase === 'starting' && planProjection !== undefined && planProjection.active !== true) {
          setAction({ phase: 'idle', code: null, detail: null });
        }
      }, [action.phase, planProjection]);

      if (plan === undefined) {
        return h('div', { className: 'dsh-pt-planMessage', role: 'status', 'data-plan-preview-state': 'unavailable' },
          planFailureText(t, temporary, resource),
          !temporary && resource.failure !== undefined ? h('p', null, resource.failure.message || '') : null,
        );
      }

      const info = callId !== undefined ? planInfoFor(revisions, callId) : undefined;
      const allPlans = revisions && Array.isArray(revisions.plans) ? revisions.plans : [];
      const latestPlan = allPlans.length > 0 ? allPlans[allPlans.length - 1] : undefined;
      const isLatest = temporary || (revisions !== undefined && callId !== undefined
        && ((info !== undefined && latestPlan !== undefined && info.id === latestPlan.id && info.latestCallId === callId) || info === undefined));
      const reviewApproval = isLatest
        ? planReviewApprovalFor(pending, { callId, markdown, temporary })
        : undefined;
      const liveItems = isLatest && progress && Array.isArray(progress.items) && progress.items.length > 0 ? progress.items : null;
      const live = liveItems !== null;
      const todoItems = live ? liveItems : parsed.checklist;
      const allDone = live && liveItems.every(item => planTodoStatus(item.status) === 'completed');

      let statusKey = null;
      let tone = 'muted';
      if (isLatest) {
        if (action.phase === 'starting') { statusKey = 'exec.statusStarting'; tone = 'active'; }
        else if (reviewApproval !== undefined) { statusKey = 'exec.statusPending'; tone = 'pending'; }
        else if (pending !== undefined) { statusKey = null; }
        else if (planActive) { statusKey = 'exec.statusReady'; tone = 'pending'; }
        else if (allDone) { statusKey = 'exec.statusCompleted'; tone = 'done'; }
        else if (running) { statusKey = 'exec.statusImplementing'; tone = 'active'; }
        else if (live) { statusKey = 'exec.statusUnfinished'; tone = 'pending'; }
      } else if (revisions !== undefined) {
        statusKey = 'exec.statusHistory';
      }

      const normalAction = isLatest && action.phase === 'idle'
        && (reviewApproval !== undefined || (pending === undefined && planActive && !running && !transitioning));
      const retryAction = isLatest && action.phase === 'error'
        && (pending === undefined || reviewApproval !== undefined);
      const showButton = isLatest && (normalAction || retryAction || action.phase === 'starting');
      const busy = action.phase === 'starting';
      const buttonLabel = busy ? t('exec.starting') : action.phase === 'error' ? t('exec.retry') : t('exec.start');
      const showError = isLatest && action.phase === 'error';
      const showBar = statusKey !== null || showButton || showError;

      const execute = () => {
        if (busy) return;
        const wasActive = planActive;
        const approval = reviewApproval !== undefined;
        setAction({ phase: 'starting', code: null, detail: null });
        Promise.resolve()
          .then(() => startPlan({
            planCallId: callId,
            planMarkdown: markdown,
            temporary,
            exitPlanMode: wasActive && !approval,
            prompt: t('exec.prompt'),
          }))
          .then((result) => {
            if (!result || result.ok !== true) {
              setAction({ phase: 'error', code: result && result.code ? result.code : 'generic', detail: result && result.detail ? String(result.detail) : '' });
              return;
            }
            if (!wasActive) setAction({ phase: 'idle', code: null, detail: null });
          }, (error) => {
            setAction({ phase: 'error', code: 'generic', detail: error instanceof Error ? error.message : String(error) });
          });
      };

      return h(React.Fragment, null,
        h('style', null, STYLES),
        h('section', { className: 'dsh-pt-planPane', 'aria-label': plan.title || t('view.open'), 'data-plan-pane': '' },
          showBar ? h('header', { className: 'dsh-pt-planBar', 'data-plan-bar': '' },
            statusKey !== null
              ? h('span', { className: 'dsh-pt-planStatus', 'data-tone': tone, 'data-plan-status': statusKey, 'aria-live': 'polite' },
                h('span', { className: 'dsh-pt-planDot', 'aria-hidden': true }),
                t(statusKey))
              : h('span', { 'aria-hidden': true }),
            h('div', { className: 'dsh-pt-planActions' },
              showButton ? h('button', {
                type: 'button',
                className: 'dsh-pt-planBtn',
                'data-plan-start': '',
                'data-plan-start-mode': busy ? 'starting' : action.phase === 'error' ? 'retry' : reviewApproval !== undefined ? 'approve' : 'execute',
                'aria-label': buttonLabel,
                title: t('exec.startTitle'),
                disabled: busy,
                'aria-busy': busy ? 'true' : undefined,
                onClick: execute,
              },
                h('span', { className: 'dsh-pt-planBtnIcon', 'aria-hidden': true }, busy ? h(SpinnerGlyph) : h(PlayGlyph)),
                buttonLabel,
              ) : null,
              showError ? h('div', { className: 'dsh-pt-planError', role: 'alert', 'data-plan-start-error': '' }, planStartErrorText(t, action)) : null,
            ),
          ) : null,
          h('div', { className: 'dsh-pt-planScroll', 'data-plan-preview': callId !== undefined ? callId : address },
            h('article', { className: 'dsh-pt-doc', 'data-plan-document': '' },
              renderMarkdownBlocks(parsed.blocks, 'plan-doc', codeLabels)),
            todoItems.length > 0 ? h(PlanTodos, { items: todoItems, live, t }) : null,
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.commands', 'remote:session', 'sessions', 'uiConversation', 'uiSession', 'sidebarRight', 'resources'],
      apply(ctx) {
        const disposeLocale = ctx.locale.register(NS, { zh: ZH, en: EN });
        if (typeof disposeLocale === 'function') ctx.effect(() => disposeLocale);

        // `conversation.input.left` sits in the composer tool row right after
        // the permission and active-plan controls. A list slot adds this cell
        // beside shipped entries without shadowing the built-in Plan chip.
        // Bind the commands service in this plugin's scope; the component stays
        // a module-level function so React sees one stable component identity.
        const enterPlan = sessionId => ctx.remote.commands.execute(sessionId, '/plan', []);
        const openLatestPlan = (sessionId, callId, revisions) => { openManagedPlan(ctx, sessionId, callId, revisions); };
        function PlanEntryControl(props) {
          return h(PlanEntry, { ...props, enterPlan });
        }

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'plan-workbench.entry',
          order: -100,
          locale: NS,
        }, PlanEntryControl));

        // The Environment card of the built-in Session panel (环境) gains a row
        // that reopens the newest plan. It stays reachable when the plan sidebar
        // tab is closed and while a plan is active or awaiting confirmation.
        ctx.slots.inject('conversation.session.panel.environment.row', () => ctx.slots.register({
          name: 'conversation.session.panel.environment.row',
          id: 'plan-workbench.open-plan',
          order: 20,
          locale: NS,
          inject: sessionId => ({
            openPlan: (targetSessionId, callId, revisions) => {
              openLatestPlan(targetSessionId || sessionId, callId, revisions);
            },
          }),
        }, PlanPanelRow));

        // This cell renders no toolbar content of its own; it only portals the
        // selection pill while a rendered plan preview contains selected text.
        const pendingInteractions = ctx.uiSession.pendingInteractions;
        function PlanQuoteControlBound(props) {
          return h(PlanQuoteControl, { ...props, pendingInteractions });
        }

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'plan-workbench.quote',
          order: -90,
          locale: NS,
        }, PlanQuoteControlBound));

        ctx.slots.inject('conversation.chat.turnTail', () => ctx.slots.register({
          name: 'conversation.chat.turnTail',
          // Shadow only the built-in plan-card cell; plan definitions, resources,
          // preview rendering, and the active-mode chip stay the built-in ones.
          id: BUILTIN_PLAN_ID,
          priority: -1,
          locale: NS,
          inject: (sessionId) => {
            const binding = ctx.sessions.binding(sessionId);
            if (binding === undefined) throw new Error(`plan-workbench: unknown session "${String(sessionId)}"`);
            const chat = ctx.uiConversation.binding(binding).target('chat');
            return {
            openPlan: (callId, revisions) => { openLatestPlan(sessionId, callId, revisions); },
              keyedHooks: {
                plans: (turn) => {
                  const snapshot = chat.getSnapshot();
                  if (snapshot === undefined) throw new Error('plan-workbench: Chat target is unavailable');
                  return snapshot.nodes.turnDataSource(Number(turn), 'submitted-plan');
                },
              },
            };
          },
        }, PlanCards));

        const reviewWindow = globalThis.crypto.randomUUID();
        const openReview = (sessionId, review, requestKey, revisions) => {
          if (review === undefined) return;
          if (review.callId !== undefined) {
            openManagedPlan(ctx, sessionId, review.callId, revisions);
            return;
          }
          // Reviews without a logged invocation keep the built-in transient preview.
          const address = `dsh-resource://plan-review/${encodeURIComponent(sessionId)}/${encodeURIComponent(`${reviewWindow}:${String(requestKey)}`)}`;
          ctx.sidebarRight.openResource(address, {
            params: { planReview: { markdown: review.plan, title: plainPlanTitle(review.plan) } },
          });
        };
        ctx.slots.inject('conversation.plan-review.actions', () => ctx.slots.register({
          name: 'conversation.plan-review.actions',
          id: BUILTIN_PLAN_ID,
          priority: -1,
          locale: NS,
          inject: sessionId => ({
            openReview: (review, requestKey, revisions) => { openReview(sessionId, review, requestKey, revisions); },
            hooks: { sidebarMounted: ctx.sidebarRight.mounted },
          }),
        }, PlanReviewLink));

        const failureDetail = (result) => {
          const error = result && result.error;
          if (error && typeof error.message === 'string') return error.code ? `${error.message} (${error.code})` : error.message;
          return 'request failed';
        };

        const sendExecutionPrompt = async (sessionId, text) => {
          let promptResult;
          try {
            const sessionRemote = ctx.get ? ctx.get('remote:session') : ctx.remote.session;
            promptResult = await sessionRemote.prompt({
              requestId: globalThis.crypto.randomUUID(),
              sessionId,
              mode: 'steer',
              content: [{ type: 'text', text }],
            });
          } catch (error) {
            return { ok: false, code: 'send', detail: error instanceof Error ? error.message : String(error) };
          }
          if (!promptResult || promptResult.ok !== true) return { ok: false, code: 'send', detail: failureDetail(promptResult) };
          return { ok: true };
        };

        /**
         * Primary action inside a plan document.
         * - A matching pending review is approved through the same answer channel
         *   the built-in Approve button uses; the original tool call continues
         *   into implementation. A steering instruction then asks the model to
         *   register and maintain its implementation todos: approval alone only
         *   removes the plan-mode guard and does not guarantee a todo_write call.
         * - With plan mode still active after "Request changes" dismissed the
         *   review, leave plan mode and send a normal user instruction to start.
         * The plugin never fabricates an approval label or bypasses the review.
         */
        const startPlan = async (sessionId, request) => {
          try {
            const promptText = typeof request.prompt === 'string' && request.prompt !== '' ? request.prompt : undefined;
            if (promptText === undefined) return { ok: false, code: 'generic', detail: 'execution prompt is unavailable' };
            const pendingMap = ctx.uiSession.pendingInteractions.getSnapshot();
            const pending = pendingMap && typeof pendingMap.get === 'function' ? pendingMap.get(sessionId) : undefined;
            const pendingApproval = planReviewApprovalFor(pending, {
              callId: request.planCallId,
              markdown: request.planMarkdown,
              temporary: request.temporary === true,
            });
            if (pendingApproval !== undefined) {
              const channel = pending && typeof pending.snapshot === 'function' ? pending.snapshot().channel : undefined;
              await pending.answer({ answers: [{ id: pendingApproval.id, selected: [pendingApproval.label] }] });
              if (channel === 'rpc' && typeof pending.dismiss === 'function') {
                try { await pending.dismiss(); } catch (error) { console.error('dsh-plan-workbench: failed to dismiss approved plan review', error); }
              }
              const started = await sendExecutionPrompt(sessionId, promptText);
              if (!started.ok) return started;
              return { ok: true, mode: 'approved' };
            }
            if (pending !== undefined) {
              return pending.kind === 'plan-review'
                ? { ok: false, code: 'approve', detail: 'pending plan review does not match this plan' }
                : { ok: false, code: 'busy', detail: 'another pending request owns the composer' };
            }
            if (request.exitPlanMode === true) {
              let exitResult;
              try {
                exitResult = await ctx.remote.commands.execute(sessionId, '/plan off', []);
              } catch (error) {
                return { ok: false, code: 'exit', detail: error instanceof Error ? error.message : String(error) };
              }
              if (!exitResult || exitResult.ok !== true) return { ok: false, code: 'exit', detail: failureDetail(exitResult) };
              if (exitResult.value === undefined) return { ok: false, code: 'exit', detail: 'unknown command: /plan off' };
            }
            const started = await sendExecutionPrompt(sessionId, promptText);
            if (!started.ok) return started;
            return { ok: true, mode: 'started' };
          } catch (error) {
            return { ok: false, code: 'generic', detail: error instanceof Error ? error.message : String(error) };
          }
        };

        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          // Shadow only the built-in plan document body. Its title, resource
          // provider, Markdown selection quoting, cards, and mode chip remain.
          key: BUILTIN_PLAN_ID,
          priority: -1,
          locale: NS,
          inject: sessionId => ({
            hooks: { planPending: ctx.uiSession.pendingInteractions },
            startPlan: request => startPlan(sessionId, request),
          }),
        }, PlanPreviewEnhanced));
      },
    };
  },
});
