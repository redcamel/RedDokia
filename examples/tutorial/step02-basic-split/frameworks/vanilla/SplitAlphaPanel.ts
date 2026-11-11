import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the left column ('split-alpha').
 * [KO] 좌측 컬럼 패널('split-alpha')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const SplitAlphaPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div><span class="rd-panel-badge rd-panel-badge--teal">type: 'row' (Left) · weight: 45</span></div>
        <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-eq>Equalize Root Row</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  // [EN] Equalize the horizontal root split ('basic-root') to 50:50
  // [KO] 루트 가로 분할('basic-root')의 비율을 50:50으로 균등 배분
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('basic-root');
  });

  return {
    // [EN] Called at 120fps whenever panel dimensions change
    // [KO] 분할선 드래그 리사이즈 시 120fps로 호출되는 업데이트 훅
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default SplitAlphaPanel;
