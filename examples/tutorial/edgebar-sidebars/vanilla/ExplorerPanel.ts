import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left EdgeBar tool window ('explorer') pinned to the `left-top` EdgeSlot.
 * [KO] `leftEdgeBar`에 등록된 좌측 탐색기 툴 윈도우 DOM 마운트 핸들러입니다.
 */
const ExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Slot: <code>left-top</code> (<code>leftEdgeBar</code>)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Click the left EdgeBar icon or header minus button to collapse</li>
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
