import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the elastic center stage ('const-flex-stage').
 * [KO] 탄력적 중앙 스테이지 패널('const-flex-stage')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const ConstFlexStagePanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">centerStage · minSize: 260px</span>
        <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
        <p class="rd-panel-body" style="margin-top: 8px">
          Switch container width presets above to watch Fixed Nav lock at 220px while this stage absorbs the delta.
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-reset>Reset Constraints</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default ConstFlexStagePanel;
