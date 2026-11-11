import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const MUTED_CARD_STYLE =
  'padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;font-variant-numeric:tabular-nums;color:var(--rd-text-muted);';

/**
 * [EN] Pure DOM panel mount handler for Sandbox B ('snap-sandbox-b').
 * [KO] Sandbox B 패널('snap-sandbox-b')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const SnapSandboxBPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Sandbox B</strong>
      <div style="${MUTED_CARD_STYLE}">
        Bounds: <strong style="color:var(--rd-text-main);" data-bounds>${Math.round(width)} × ${Math.round(height)} px</strong>
      </div>
    </div>
  `;

  const boundsEl = container.querySelector('[data-bounds]')!;

  return {
    update: ({ width: w, height: h }) => {
      boundsEl.textContent = `${Math.round(w)} × ${Math.round(h)} px`;
    },
  };
};

export default SnapSandboxBPanel;
