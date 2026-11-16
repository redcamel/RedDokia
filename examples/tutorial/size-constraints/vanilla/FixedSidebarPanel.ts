import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left sidebar configured with `fixed: true`, `minSize: 170`, and `maxSize: 320`.
 * [KO] `fixed: true`, `minSize: 170`, `maxSize: 320`이 적용된 좌측 고정폭 사이드바입니다.
 */
const FixedSidebarPanel: RedDokiaViewMountHandler = (container, { width }) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Fixed Sidebar (<span data-width>${Math.round(width)}</span>px)</h3>
      <ul>
        <li><code>fixed: true</code> — Keeps pixel width on window resize</li>
        <li><code>minSize: 170</code> · <code>maxSize: 320</code></li>
      </ul>
    </div>
  `;
  const widthEl = container.querySelector('[data-width]')!;
  return {
    update: ({ width: w }) => {
      widthEl.textContent = String(Math.round(w));
    },
  };
};

export default FixedSidebarPanel;
