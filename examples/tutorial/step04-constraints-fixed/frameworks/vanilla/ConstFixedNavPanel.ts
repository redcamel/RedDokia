import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the fixed-width sidebar ('const-fixed-nav').
 * [KO] 고정 픽셀 사이드바('const-fixed-nav')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const ConstFixedNavPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">fixed: true · 170–320px</span>
        <div class="rd-panel-hero rd-panel-hero--warning" data-width>${Math.round(width)}px</div>
        <p class="rd-panel-body" style="margin-top: 8px" data-body>
          Holds pixel width when outer container resizes. Height: ${Math.round(height)}px.
        </p>
      </div>
    </div>
  `;

  const widthEl = container.querySelector('[data-width]')!;
  const bodyEl = container.querySelector('[data-body]')!;

  return {
    update: ({ width: w, height: h }) => {
      widthEl.textContent = `${Math.round(w)}px`;
      bodyEl.textContent = `Holds pixel width when outer container resizes. Height: ${Math.round(h)}px.`;
    },
  };
};

export default ConstFixedNavPanel;
