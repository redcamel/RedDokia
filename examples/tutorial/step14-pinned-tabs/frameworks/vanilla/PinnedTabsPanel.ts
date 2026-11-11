import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler demonstrating `pinned` / `closable` flags and `controller.togglePinView()`.
 * [KO] 탭의 `pinned` / `closable` 상태 표시 및 `controller.togglePinView()` 토글을 시연하는 순수 DOM 마운트 핸들러입니다.
 */
const PinnedTabsPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <div class="rd-panel-row">
          <span class="rd-panel-pill" data-pinned-pill></span>
          <span class="rd-panel-pill" style="color: var(--rd-text-muted)" data-closable-pill></span>
        </div>
      </div>

      <div class="rd-panel-body">
        Pinned tabs anchor to the left side of the tab bar and resist bulk-close operations. Hover the tab strip and roll your mouse wheel to scroll horizontally across overflowing tabs.
      </div>

      <div class="rd-panel-row">
        <button type="button" data-pin-btn></button>
        <button type="button" class="rd-panel-btn" data-reset-btn>
          Reset All 8 Tabs
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const pinnedPillEl = container.querySelector<HTMLElement>('[data-pinned-pill]')!;
  const closablePillEl = container.querySelector('[data-closable-pill]')!;
  const pinBtn = container.querySelector<HTMLButtonElement>('[data-pin-btn]')!;
  const resetBtn = container.querySelector<HTMLButtonElement>('[data-reset-btn]')!;

  // [EN] Toggle pin status of the current tab ('pinned: true' <-> 'pinned: false')
  // [KO] 현재 탭의 고정 상태('pinned: true' <-> 'pinned: false') 토글
  pinBtn.addEventListener('click', () => {
    currentProps.controller.togglePinView(currentProps.viewId);
  });

  resetBtn.addEventListener('click', () => {
    currentProps.controller.resetLayout();
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPinned = Boolean(p.viewSpec?.pinned);
    const isClosable = p.viewSpec?.closable !== false;
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    pinnedPillEl.textContent = `pinned: ${String(isPinned)}`;
    pinnedPillEl.style.color = isPinned
      ? 'var(--rd-accent-teal)'
      : 'var(--rd-text-muted)';
    closablePillEl.textContent = `closable: ${String(isClosable)}`;
    pinBtn.textContent = isPinned ? 'Unpin Current Tab' : 'Pin Current Tab';
    pinBtn.className = isPinned
      ? 'rd-panel-btn'
      : 'rd-panel-btn rd-panel-btn--primary';
    pinBtn.style.borderColor = isPinned ? 'var(--rd-accent)' : '';
  };

  syncDOM(initialProps);

  return {
    update: nextProps => {
      syncDOM(nextProps);
    },
  };
};

export default PinnedTabsPanel;
