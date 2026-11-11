import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Terminal panel ('edge-terminal') at `bottom`.
 * [KO] 하단 외곽 슬롯(`bottom`)에 바인딩된 터미널 패널('edge-terminal')의 순수 DOM 마운트 핸들러입니다.
 */
const EdgeTerminalPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div><span class="rd-panel-badge rd-panel-badge--teal">edgeSlot: 'bottom'</span></div>
        <div class="rd-panel-title" style="margin-top: 8px; font-family: var(--rd-font-mono)" data-size>
          ${Math.round(width)} × ${Math.round(height)}px
        </div>
      </div>
      <div>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-toggle>Collapse bottom</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-toggle]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('bottom');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default EdgeTerminalPanel;
