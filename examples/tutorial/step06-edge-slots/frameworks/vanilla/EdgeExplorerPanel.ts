import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Explorer panel ('edge-explorer') at `left-top`.
 * [KO] 좌상단 외곽 슬롯(`left-top`)에 바인딩된 탐색기 패널('edge-explorer')의 순수 DOM 마운트 핸들러입니다.
 */
const EdgeExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div><span class="rd-panel-badge rd-panel-badge--teal">edgeSlot: 'left-top'</span></div>
        <div class="rd-panel-title" style="margin-top: 8px; font-family: var(--rd-font-mono)" data-size>
          ${Math.round(width)} × ${Math.round(height)}px
        </div>
      </div>
      <div>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-toggle>Collapse left-top</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-toggle]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('left-top');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default EdgeExplorerPanel;
