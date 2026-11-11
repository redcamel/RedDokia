import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler demonstrating async tab close interception (`onBeforeCloseView`).
 * [KO] 비동기 탭 닫기 가드(`onBeforeCloseView`) 동작을 시연하는 순수 DOM 마운트 핸들러입니다.
 */
const CloseGuardPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span
          data-pill
          style="display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border)"
        ></span>
      </div>

      <div class="rd-panel-body">
        Click the tab close button (● / ×) or press middle-click. Unsaved tabs intercept closure via an async Promise&lt;boolean&gt; guard in onBeforeCloseView.
      </div>

      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-toggle-dirty></button>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-close-btn>
          Attempt Close Tab
        </button>
        <button
          type="button"
          data-reopen-btn
          style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: 1px solid var(--rd-border); background: var(--rd-panel-bg); color: var(--rd-text-muted)"
        >
          Reopen All
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const pillEl = container.querySelector<HTMLElement>('[data-pill]')!;
  const toggleBtn = container.querySelector<HTMLButtonElement>('[data-toggle-dirty]')!;
  const closeBtn = container.querySelector<HTMLButtonElement>('[data-close-btn]')!;
  const reopenBtn = container.querySelector<HTMLButtonElement>('[data-reopen-btn]')!;

  // [EN] Toggle dirty flag to test guarded vs immediate tab closure
  // [KO] 보호된 닫기(dirty: true)와 즉시 닫기(dirty: false) 비교를 위한 상태 토글
  toggleBtn.addEventListener('click', () => {
    const isDirty = Boolean(currentProps.viewSpec?.dirty);
    currentProps.controller.setViewDirty(currentProps.viewId, !isDirty);
  });

  // [EN] Attempt to close this tab (triggers `onBeforeCloseView` hook)
  // [KO] 현재 탭 닫기 시도 (`onBeforeCloseView` 비동기 훅 실행)
  closeBtn.addEventListener('click', () => {
    currentProps.controller.closeView(currentProps.viewId);
  });

  reopenBtn.addEventListener('click', () => {
    currentProps.controller.resetLayout();
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isDirty = Boolean(p.viewSpec?.dirty);
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    pillEl.textContent = isDirty
      ? 'dirty: true (Protected)'
      : 'dirty: false (Immediate Close)';
    pillEl.style.color = isDirty
      ? 'var(--rd-accent-teal)'
      : 'var(--rd-text-muted)';
    toggleBtn.textContent = `Toggle Dirty (${isDirty ? 'Mark Saved' : 'Mark Unsaved'})`;
  };

  syncDOM(initialProps);

  return {
    update: nextProps => {
      syncDOM(nextProps);
    },
  };
};

export default CloseGuardPanel;
