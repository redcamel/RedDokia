import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the left Workspace sidebar ('chrome-nav').
 * [KO] 좌측 워크스페이스 사이드바('chrome-nav')의 순수 DOM 마운트 핸들러입니다.
 */
const ChromeNavPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal" data-badge>
            SIDEBAR · ${Math.round(width)} × ${Math.round(height)}px
          </span>
        </div>
        <p class="rd-panel-body" style="margin-top: 10px">
          Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-hide>Hide Sidebar</button>
      </div>
    </div>
  `;

  const badgeEl = container.querySelector('[data-badge]')!;
  container.querySelector('[data-hide]')!.addEventListener('click', () => {
    controller.toggleLeftColumn();
  });

  return {
    update: ({ width: w, height: h }) => {
      badgeEl.textContent = `SIDEBAR · ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default ChromeNavPanel;
