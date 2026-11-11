import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Right Inspector ('resp-right-view').
 * [KO] 우측 인스펙터('resp-right-view')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const RespRightPanel: RedDokiaViewMountHandler = (container, { width }) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Right Inspector</strong>
      <div class="rd-panel-mono-card" data-info>Auto-hides &lt; 920px (${Math.round(width)}px)</div>
    </div>
  `;

  const infoEl = container.querySelector('[data-info]')!;

  return {
    update: ({ width: w }) => {
      infoEl.textContent = `Auto-hides < 920px (${Math.round(w)}px)`;
    },
  };
};

export default RespRightPanel;
