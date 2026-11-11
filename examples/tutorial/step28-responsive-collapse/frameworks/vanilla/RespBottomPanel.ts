import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Bottom Console ('resp-bottom-view').
 * [KO] 하단 콘솔('resp-bottom-view')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const RespBottomPanel: RedDokiaViewMountHandler = (container, { height }) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Bottom Console</strong>
      <div class="rd-panel-mono-card" data-info>Auto-hides height &lt; 480px (${Math.round(height)}px)</div>
    </div>
  `;

  const infoEl = container.querySelector('[data-info]')!;

  return {
    update: ({ height: h }) => {
      infoEl.textContent = `Auto-hides height < 480px (${Math.round(h)}px)`;
    },
  };
};

export default RespBottomPanel;
