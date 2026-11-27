var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel mount handler controlling \`pinned\`, \`dirty\`, \`badge\`, and bulk tab close (\`closeSavedViews\`, \`closeOtherViews\`).
 * [KO] \`pinned\`, \`dirty\`, \`badge\` 상태 변경 및 일괄 닫기(\`closeSavedViews\`, \`closeOtherViews\`)를 제어하는 순수 DOM 마운트 핸들러입니다.
 */
const TabStateControlPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li data-pin-item></li>
        <li data-dirty-item></li>
        <li><code>closeSavedViews(groupId)</code> — Closes clean tabs while protecting <code>pinned</code> and <code>dirty</code> tabs</li>
      </ul>

      <div style="font-size: 12px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">1. Tab Metadata State</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px">
        <button type="button" data-toggle-pin></button>
        <button type="button" data-toggle-dirty></button>
        <button type="button" data-inc-badge></button>
      </div>

      <div style="font-size: 12px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">2. Bulk Close Actions</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-close-saved>
          Close Saved Tabs (closeSavedViews)
        </button>
        <button type="button" data-close-others>
          Close Others (closeOtherViews)
        </button>
        <button type="button" data-reopen-all>
          Reopen All Tabs
        </button>
      </div>
    </div>
  \`;

  const titleEl = container.querySelector('[data-title]')!;
  const pinItemEl = container.querySelector('[data-pin-item]')!;
  const dirtyItemEl = container.querySelector('[data-dirty-item]')!;
  const togglePinBtn = container.querySelector<HTMLButtonElement>('[data-toggle-pin]')!;
  const toggleDirtyBtn = container.querySelector<HTMLButtonElement>('[data-toggle-dirty]')!;
  const incBadgeBtn = container.querySelector<HTMLButtonElement>('[data-inc-badge]')!;
  const closeSavedBtn = container.querySelector<HTMLButtonElement>('[data-close-saved]')!;
  const closeOthersBtn = container.querySelector<HTMLButtonElement>('[data-close-others]')!;
  const reopenAllBtn = container.querySelector<HTMLButtonElement>('[data-reopen-all]')!;

  togglePinBtn.addEventListener('click', () => {
    currentProps.controller.togglePinView(currentProps.viewId);
  });

  toggleDirtyBtn.addEventListener('click', () => {
    const isDirty = Boolean(currentProps.viewSpec?.dirty);
    currentProps.controller.setViewDirty(currentProps.viewId, !isDirty);
  });

  incBadgeBtn.addEventListener('click', () => {
    const nextCount = Number(currentProps.viewSpec?.badge ?? 0) + 1;
    currentProps.controller.updateView(currentProps.viewId, { badge: nextCount });
  });

  closeSavedBtn.addEventListener('click', () => {
    currentProps.controller.closeSavedViews(currentProps.groupId ?? 'contents');
  });

  closeOthersBtn.addEventListener('click', () => {
    currentProps.controller.closeOtherViews(
      currentProps.groupId ?? 'contents',
      currentProps.viewId
    );
  });

  reopenAllBtn.addEventListener('click', () => {
    currentProps.controller.resetLayout();
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPinned = Boolean(p.viewSpec?.pinned);
    const isDirty = Boolean(p.viewSpec?.dirty);
    const badge = p.viewSpec?.badge;

    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    pinItemEl.innerHTML = \`<code>pinned: \${String(isPinned)}</code> — Anchors the tab on the left of the tab bar\`;
    dirtyItemEl.innerHTML = \`<code>dirty: \${String(isDirty)}</code> — Displays an unsaved indicator dot (<code>●</code>)\${
      badge !== undefined ? \` · <code>badge: \${String(badge)}</code>\` : ''
    }\`;
    togglePinBtn.textContent = \`Toggle Pin (\${p.viewId})\`;
    toggleDirtyBtn.textContent = \`Toggle Dirty (\${p.viewId})\`;
    incBadgeBtn.textContent = \`+1 Badge (\${p.viewId})\`;
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default TabStateControlPanel;
`;export{e as default};