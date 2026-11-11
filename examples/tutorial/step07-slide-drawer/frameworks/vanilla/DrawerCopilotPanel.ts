import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Right AI Copilot drawer ('drawer-copilot').
 * [KO] 우상단(`right-top`) 슬라이드 오버 AI 코파일럿('drawer-copilot')의 순수 DOM 마운트 핸들러입니다.
 */
const DrawerCopilotPanel: RedDokiaViewMountHandler = (
  container,
  { width, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal" data-badge>
            SLIDE-OVER · right-top (${Math.round(width)}px)
          </span>
        </div>
        <p class="rd-panel-body" style="margin-top: 10px">
          Drag the inner drawer edge to resize width, or click outside to dismiss.
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-mode>Switch Dock / Drawer Mode</button>
      </div>
    </div>
  `;

  const badgeEl = container.querySelector('[data-badge]')!;
  container.querySelector('[data-mode]')!.addEventListener('click', () => {
    controller.toggleEdgeSlotDrawer('right-top');
  });

  return {
    update: ({ width: w }) => {
      badgeEl.textContent = `SLIDE-OVER · right-top (${Math.round(w)}px)`;
    },
  };
};

export default DrawerCopilotPanel;
