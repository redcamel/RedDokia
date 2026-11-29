import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Minimal DOM panel showing one tab state (`pinned`, `dirty`, `badge`, or `saved`) with a single focused toggle action.
 * [KO] 각 탭 상태(`pinned`, `dirty`, `badge`, `saved`)를 설명하고 해당 상태의 단일 제어 버튼만 제공하는 순수 DOM 패널입니다.
 */
const TabStateControlPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-title style="margin: 0 0 8px"></h3>
      <p data-desc style="margin: 0 0 12px; opacity: 0.85"></p>
      <div style="margin-bottom: 10px">
        <button type="button" data-action></button>
      </div>
      <p data-hint style="margin: 0; font-size: 14px; opacity: 0.65"></p>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const descEl = container.querySelector('[data-desc]')!;
  const actionBtn = container.querySelector<HTMLButtonElement>('[data-action]')!;
  const hintEl = container.querySelector('[data-hint]')!;

  actionBtn.addEventListener('click', () => {
    const { viewId, groupId, viewSchema, controller } = currentProps;
    if (viewId === 'pinned-tab') {
      controller.togglePinView(viewId);
    } else if (viewId === 'dirty-tab') {
      controller.updateView(viewId, { dirty: !viewSchema?.dirty });
    } else if (viewId === 'badge-tab') {
      controller.updateView(viewId, { badge: Number(viewSchema?.badge ?? 0) + 1 });
    } else {
      controller.closeSavedViews(groupId ?? 'contents');
    }
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPinned = Boolean(p.viewSchema?.pinned);
    const isDirty = Boolean(p.viewSchema?.dirty);
    const badge = Number(p.viewSchema?.badge ?? 0);

    titleEl.textContent = p.viewSchema?.title ?? p.viewId;

    if (p.viewId === 'pinned-tab') {
      descEl.innerHTML = `This tab uses <code>pinned: ${String(isPinned)}</code>. Pinned tabs stay anchored on the left and are protected from bulk close.`;
      actionBtn.textContent = isPinned ? 'Unpin Tab' : 'Pin Tab';
      hintEl.innerHTML =
        'You can also right-click any tab header to toggle Pin or run bulk close actions from the built-in context menu.';
    } else if (p.viewId === 'dirty-tab') {
      descEl.innerHTML = `This tab uses <code>dirty: ${String(isDirty)}</code>. Dirty tabs display an unsaved dot (<code>●</code>) and are skipped by <code>closeSavedViews()</code>.`;
      actionBtn.textContent = isDirty ? 'Clear Dirty (●)' : 'Mark Dirty (●)';
      hintEl.innerHTML =
        'Drag tabs into one group and right-click a tab header to test <code>Close Saved</code> protection.';
    } else if (p.viewId === 'badge-tab') {
      descEl.innerHTML = `This tab uses <code>badge: ${badge}</code>. Use <code>badge</code> to render live counters or status markers directly on the tab header.`;
      actionBtn.textContent = `+1 Badge (${badge})`;
      hintEl.innerHTML =
        'Right-click any tab header to manage Pin and bulk close actions via the built-in context menu.';
    } else {
      descEl.innerHTML =
        'This tab is clean (not pinned, not dirty). Saved tabs are closed when <code>closeSavedViews(groupId)</code> runs.';
      actionBtn.textContent = 'Close Saved Tabs';
      hintEl.innerHTML =
        'Right-click any tab header to run <code>Close Saved</code> or <code>Close Others</code> from the built-in context menu.';
    }
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default TabStateControlPanel;
