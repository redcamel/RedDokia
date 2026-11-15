import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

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
        <span class="rd-panel-badge rd-panel-pill" data-pill></span>
      </div>

      <ul class="rd-panel-list">
        <li>Click the tab close button (● / ×), middle-click the tab, or click <strong>Attempt Close Tab</strong> below</li>
        <li>Unsaved (<code class="rd-panel-inline-code">dirty: true</code>) tabs intercept closure via an async <code class="rd-panel-inline-code">Promise&lt;boolean&gt;</code> in <code class="rd-panel-inline-code">onBeforeCloseView</code></li>
      </ul>

      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-toggle-dirty></button>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-close-btn>
          Attempt Close Tab
        </button>
        <button type="button" class="rd-panel-btn" data-reopen-btn>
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

  toggleBtn.addEventListener('click', () => {
    const isDirty = Boolean(currentProps.viewSpec?.dirty);
    currentProps.controller.setViewDirty(currentProps.viewId, !isDirty);
  });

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
    pillEl.className = `rd-panel-badge rd-panel-pill ${
      isDirty ? 'rd-panel-badge--teal' : ''
    }`;
    toggleBtn.textContent = `Toggle Dirty (${isDirty ? 'Mark Saved' : 'Mark Unsaved'})`;
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default CloseGuardPanel;
