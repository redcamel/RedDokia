import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Draggable Test View ('hl-extra-tab').
 * [KO] 잠금 그룹 드롭 거부 테스트용 탭 패널('hl-extra-tab')의 순수 DOM 마운트 핸들러입니다.
 */
const HlExtraTabPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--accent">DRAG TEST TAB</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced">Draggable Test View</h4>
        <p class="rd-panel-body" data-body>
          Drag this tab header over the right Kiosk group (${Math.round(width)} × ${Math.round(height)}px) to test lock protection.
        </p>
      </div>
    </div>
  `;

  const bodyEl = container.querySelector('[data-body]')!;

  return {
    update: ({ width: w, height: h }) => {
      bodyEl.textContent = `Drag this tab header over the right Kiosk group (${Math.round(w)} × ${Math.round(h)}px) to test lock protection.`;
    },
  };
};

export default HlExtraTabPanel;
