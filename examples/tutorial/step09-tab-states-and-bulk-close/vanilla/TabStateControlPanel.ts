import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler controlling `pinned`, `dirty`, `badge`, and bulk tab close (`closeSavedViews`).
 * [KO] `pinned`, `dirty`, `badge` 상태 변경 및 일괄 닫기(`closeSavedViews`)를 제어하는 순수 DOM 마운트 핸들러입니다.
 */
const TabStateControlPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <div class="rd-panel-row">
          <span class="rd-panel-badge rd-panel-pill" data-pin-pill></span>
          <span class="rd-panel-badge rd-panel-pill" data-dirty-pill></span>
          <span class="rd-panel-badge rd-panel-pill rd-panel-badge--accent" data-badge-pill></span>
        </div>
      </div>

      <ul class="rd-panel-list">
        <li><code class="rd-panel-inline-code">pinned: true</code> — Stays anchored on the left of the tab strip</li>
        <li><code class="rd-panel-inline-code">dirty: true</code> — Displays an unsaved indicator dot (●) on the tab</li>
        <li><code class="rd-panel-inline-code">closeSavedViews(groupId)</code> — Closes clean tabs while protecting pinned and dirty tabs</li>
      </ul>

      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-toggle-pin></button>
        <button type="button" class="rd-panel-btn" data-toggle-dirty>
          Toggle Dirty on Shader.wgsl
        </button>
        <button type="button" class="rd-panel-btn" data-inc-badge>
          +1 Badge on Shader.wgsl
        </button>
      </div>

      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-close-saved>
          Close Saved Tabs (closeSavedViews)
        </button>
        <button type="button" class="rd-panel-btn" data-close-others>
          Close Others (closeOtherViews)
        </button>
        <button type="button" class="rd-panel-btn" data-reopen-all>
          Reopen All Tabs
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const pinPillEl = container.querySelector<HTMLElement>('[data-pin-pill]')!;
  const dirtyPillEl = container.querySelector<HTMLElement>('[data-dirty-pill]')!;
  const badgePillEl = container.querySelector<HTMLElement>('[data-badge-pill]')!;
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
    currentProps.controller.closeSavedViews(currentProps.groupId ?? 'center');
  });

  closeOthersBtn.addEventListener('click', () => {
    currentProps.controller.closeOtherViews(
      currentProps.groupId ?? 'center',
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
    pinPillEl.textContent = `pinned: ${String(isPinned)}`;
    pinPillEl.className = `rd-panel-badge rd-panel-pill ${
      isPinned ? 'rd-panel-badge--accent' : ''
    }`;

    dirtyPillEl.textContent = `dirty: ${String(isDirty)}`;
    dirtyPillEl.className = `rd-panel-badge rd-panel-pill ${
      isDirty ? 'rd-panel-badge--warning' : 'rd-panel-badge--teal'
    }`;

    if (badge !== undefined) {
      badgePillEl.style.display = '';
      badgePillEl.textContent = `badge: ${String(badge)}`;
    } else {
      badgePillEl.style.display = 'none';
    }

    togglePinBtn.textContent = `Toggle Pin (${p.viewId})`;
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default TabStateControlPanel;
