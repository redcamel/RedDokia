import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the primary RenderViewport ('drawer-viewport').
 * [KO] 드로어 개폐 시에도 0px 리플로우를 유지하는 중앙 뷰포트('drawer-viewport')의 순수 DOM 마운트 핸들러입니다.
 */
const DrawerViewportPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal">ZERO LAYOUT-SHIFT OVERLAY DRAWERS</span>
        </div>
        <div class="rd-panel-hero" data-hero>CenterStage Width: ${Math.round(width)}px</div>
        <p class="rd-panel-body" style="margin-top: 10px" data-body>
          Open either Slide-Over Drawer below or from the EdgeBar — CenterStage stays at ${Math.round(width)} × ${Math.round(height)}px with 0px reflow!
        </p>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-left>Toggle Left Assets Drawer</button>
        <button type="button" class="rd-panel-btn" data-right>Toggle Right Copilot Drawer</button>
      </div>
    </div>
  `;

  const heroEl = container.querySelector('[data-hero]')!;
  const bodyEl = container.querySelector('[data-body]')!;

  container.querySelector('[data-left]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('left-top');
  });
  container.querySelector('[data-right]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('right-top');
  });

  return {
    update: ({ width: w, height: h }) => {
      heroEl.textContent = `CenterStage Width: ${Math.round(w)}px`;
      bodyEl.textContent = `Open either Slide-Over Drawer below or from the EdgeBar — CenterStage stays at ${Math.round(w)} × ${Math.round(h)}px with 0px reflow!`;
    },
  };
};

export default DrawerViewportPanel;
