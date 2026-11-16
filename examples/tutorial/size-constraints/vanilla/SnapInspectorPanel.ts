import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Right sidebar configured with `snap: true`, `minSize: 180`, and `maxSize: 360`.
 * [KO] `snap: true`, `minSize: 180`, `maxSize: 360`이 설정된 우측 스냅 사이드바입니다.
 */
const SnapInspectorPanel: RedDokiaViewMountHandler = (container, { width }) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Snap Inspector (<span data-width>${Math.round(width)}</span>px)</h3>
      <ul>
        <li><code>snap: true</code> — Drag past 90px (half of <code>minSize</code>) to snap shut</li>
        <li><code>minSize: 180</code> · <code>maxSize: 360</code></li>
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

export default SnapInspectorPanel;
