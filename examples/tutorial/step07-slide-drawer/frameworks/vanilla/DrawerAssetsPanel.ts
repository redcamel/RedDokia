import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Left Asset Browser drawer ('drawer-assets').
 * [KO] 좌상단(`left-top`) 슬라이드 오버 에셋 브라우저('drawer-assets')의 순수 DOM 마운트 핸들러입니다.
 */
const DrawerAssetsPanel: RedDokiaViewMountHandler = (
  container,
  { width, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal" data-badge>
            SLIDE-OVER · left-top (${Math.round(width)}px)
          </span>
        </div>
        <p class="rd-panel-body" style="margin-top: 10px">
          Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-mode>Switch Dock / Drawer Mode</button>
      </div>
    </div>
  `;

  const badgeEl = container.querySelector('[data-badge]')!;
  container.querySelector('[data-mode]')!.addEventListener('click', () => {
    controller.toggleEdgeSlotDrawer('left-top');
  });

  return {
    update: ({ width: w }) => {
      badgeEl.textContent = `SLIDE-OVER · left-top (${Math.round(w)}px)`;
    },
  };
};

export default DrawerAssetsPanel;
