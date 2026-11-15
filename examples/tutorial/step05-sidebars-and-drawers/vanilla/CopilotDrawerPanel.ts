import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the right slide-over drawer ('copilot-drawer').
 * [KO] 우측 슬라이드 오버 드로어('copilot-drawer')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const CopilotDrawerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--accent">SLIDE-OVER DRAWER · right-top</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          AI Drawer (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Floats over the workspace as an overlay drawer without triggering a layout reflow on the center editor.
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-close>Close Drawer</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-close]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('right-top');
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `AI Drawer (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default CopilotDrawerPanel;
