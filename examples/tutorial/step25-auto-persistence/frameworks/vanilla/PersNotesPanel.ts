import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Scratchpad ('pers-notes').
 * [KO] Scratchpad 패널('pers-notes')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PersNotesPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Scratchpad</strong>
      <div class="rd-panel-mono-card" data-bounds>
        Current Bounds: ${Math.round(width)} × ${Math.round(height)} px
      </div>
    </div>
  `;

  const boundsEl = container.querySelector('[data-bounds]')!;

  return {
    update: ({ width: w, height: h }) => {
      boundsEl.textContent = `Current Bounds: ${Math.round(w)} × ${Math.round(h)} px`;
    },
  };
};

export default PersNotesPanel;
