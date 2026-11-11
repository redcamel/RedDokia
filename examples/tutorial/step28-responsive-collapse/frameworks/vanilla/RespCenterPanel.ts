import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the protected CenterStage ('resp-center-view').
 * [KO] 보호된 CenterStage('resp-center-view')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const RespCenterPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 28 · Responsive Auto-Collapse</div>
      <div class="rd-panel-mono-card">
        Protected CenterStage: <strong data-size>${Math.round(width)} × ${Math.round(height)} px</strong>
      </div>
      <div class="rd-panel-body">
        Use the width simulator bar above: below <strong>920px</strong> the Right sidebar collapses first; below <strong>680px</strong> Left collapses too, with +32px hysteresis on expand!
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)} px`;
    },
  };
};

export default RespCenterPanel;
