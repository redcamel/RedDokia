import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Layers panel ('edge-layers') at `right-bottom`.
 * [KO] 우하단 외곽 슬롯(`right-bottom`)에 바인딩된 레이어 패널('edge-layers')의 순수 DOM 마운트 핸들러입니다.
 */
const EdgeLayersPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div><span class="rd-panel-badge rd-panel-badge--teal">edgeSlot: 'right-bottom'</span></div>
        <div class="rd-panel-title" style="margin-top: 8px; font-family: var(--rd-font-mono)" data-size>
          ${Math.round(width)} × ${Math.round(height)}px
        </div>
      </div>
      <div>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-toggle>Collapse right-bottom</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-toggle]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('right-bottom');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default EdgeLayersPanel;
