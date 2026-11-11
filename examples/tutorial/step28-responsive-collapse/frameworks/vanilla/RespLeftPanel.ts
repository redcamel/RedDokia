import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Left Sidebar ('resp-left-view').
 * [KO] 좌측 사이드바('resp-left-view')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const RespLeftPanel: RedDokiaViewMountHandler = (container, { width }) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Left Sidebar</strong>
      <div class="rd-panel-mono-card" data-info>Auto-hides &lt; 680px (${Math.round(width)}px)</div>
    </div>
  `;

  const infoEl = container.querySelector('[data-info]')!;

  return {
    update: ({ width: w }) => {
      infoEl.textContent = `Auto-hides < 680px (${Math.round(w)}px)`;
    },
  };
};

export default RespLeftPanel;
