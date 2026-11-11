import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the top-right split panel ('split-beta').
 * [KO] 우측 중첩 세로 분할의 상단 패널('split-beta')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const SplitBetaPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div><span class="rd-panel-badge rd-panel-badge--teal">type: 'col' (Top) · weight: 55</span></div>
        <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-eq>Equalize Right Col</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  // [EN] Equalize the nested vertical column split ('basic-right-col') to 50:50
  // [KO] 우측 중첩 세로 분할('basic-right-col')의 상하 비율을 50:50으로 균등 배분
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('basic-right-col');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default SplitBetaPanel;
