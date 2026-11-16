import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left docked sidebar panel ('explorer') in `left-top`.
 * [KO] 중앙 영역을 분할하며 열리는 좌측 고정 도킹 사이드바 핸들러입니다.
 */
const ExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Mode: <strong>Pinned Grid Dock</strong> (<code>left-top</code>)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Resizes the center editor width when expanded or collapsed</li>
      </ul>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Size: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default ExplorerPanel;
