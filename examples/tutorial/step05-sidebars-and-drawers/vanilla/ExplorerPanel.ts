import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the left push sidebar ('explorer').
 * [KO] 좌측 분할 사이드바('explorer')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const ExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal">PUSH SIDEBAR · left-top</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          Explorer (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Collapsing or expanding this sidebar via the left EdgeBar rail resizes the main editor grid.
        </p>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Explorer (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default ExplorerPanel;
