import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the snap-collapsible right inspector ('const-snap-inspector').
 * [KO] 스냅 폴딩 우측 인스펙터 패널('const-snap-inspector')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const ConstSnapInspectorPanel: RedDokiaViewMountHandler = (
  container,
  { width }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">snap: true · min: 180px</span>
        <div class="rd-panel-hero rd-panel-hero--teal" data-width>${Math.round(width)}px</div>
        <p class="rd-panel-body" style="margin-top: 8px">
          Drag sash right past 180px threshold to auto-snap collapse into the right EdgeBar.
        </p>
      </div>
    </div>
  `;

  const widthEl = container.querySelector('[data-width]')!;

  return {
    update: ({ width: w }) => {
      widthEl.textContent = `${Math.round(w)}px`;
    },
  };
};

export default ConstSnapInspectorPanel;
