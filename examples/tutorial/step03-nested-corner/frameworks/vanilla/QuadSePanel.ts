import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Bottom-Right [SE] quadrant ('quad-view-se').
 * [KO] 우하단 [SE] 사분면 패널('quad-view-se')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const QuadSePanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div style="display: flex; justify-content: flex-end">
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-eq style="color: var(--rd-accent-teal); background: var(--rd-panel-bg)">
          <span>2D Center (+) ↖</span>
        </button>
      </div>
      <div style="text-align: right">
        <div><span class="rd-panel-badge">QUADRANT SE</span></div>
        <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  // [EN] Equalize root row and both left/right columns back to 50:50
  // [KO] 루트 가로 분할과 좌·우 세로 컬럼을 모두 50:50 정중앙으로 균등 정렬
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('quad-root');
    controller.equalizeSplit('quad-left-col');
    controller.equalizeSplit('quad-right-col');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default QuadSePanel;
