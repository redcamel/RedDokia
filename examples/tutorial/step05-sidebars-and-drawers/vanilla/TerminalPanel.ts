import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the bottom terminal ('terminal').
 * [KO] 하단 터미널 패널('terminal')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const TerminalPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-mono-card">
        <div style="color: var(--rd-color-success); font-weight: 600">
          $ reddokia dev --port 5173 (bottom push slot)
        </div>
        <div style="margin-top: 4px; color: var(--rd-text-muted)" data-size>
          Terminal viewport: ${Math.round(width)} × ${Math.round(height)}px
        </div>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Terminal viewport: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default TerminalPanel;
