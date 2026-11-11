import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the bottom-right split panel ('split-gamma').
 * [KO] 우측 중첩 세로 분할의 하단 패널('split-gamma')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const SplitGammaPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div><span class="rd-panel-badge rd-panel-badge--teal">type: 'col' (Bottom) · weight: 45</span></div>
        <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-eq>Equalize Right Col</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('basic-right-col');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default SplitGammaPanel;
