import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left EdgeBar tool window ('search') pinned to the `left-top` EdgeSlot.
 * [KO] `leftEdgeBar`의 두 번째 아이콘으로 등록된 검색 툴 윈도우 핸들러입니다.
 */
const SearchPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Search</h3>
      <ul>
        <li>Slot: <code>left-top</code> (<code>leftEdgeBar[1]</code>)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Switch between Explorer, Search, and Source Control from the left EdgeBar rail</li>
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

export default SearchPanel;
