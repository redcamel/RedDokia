import type { EdgeSlot, RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const SLOTS: EdgeSlot[] = [
  'left-top',
  'left-bottom',
  'bottom',
  'right-top',
  'right-bottom',
];

/**
 * [EN] Pure DOM panel mount handler for the primary Center Canvas ('edge-canvas').
 * [KO] 5개 외곽 슬롯을 개별 토글할 수 있는 중앙 캔버스 패널('edge-canvas')의 순수 DOM 마운트 핸들러입니다.
 */
const EdgeCanvasPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--accent">5-SLOT PERIPHERAL IDE SHELL</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          Center Canvas (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Click EdgeBar rail icons on the left/right stripes or toggle any slot below:
        </p>
      </div>
      <div class="rd-panel-row">
        ${SLOTS.map((slot) => `<button type="button" class="rd-panel-btn rd-panel-btn--mono" data-slot="${slot}">${slot}</button>`).join('')}
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelectorAll<HTMLButtonElement>('[data-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.slot as EdgeSlot;
      controller.toggleEdgeSlot(slot);
    });
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Center Canvas (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EdgeCanvasPanel;
