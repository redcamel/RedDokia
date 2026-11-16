import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left EdgeBar tool window ('git') with `badge: 3` pinned to the `left-top` EdgeSlot.
 * [KO] `leftEdgeBar`의 세 번째 아이콘(`badge: 3`)으로 등록된 소스 컨트롤 툴 윈도우 핸들러입니다.
 */
const GitPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Source Control</h3>
      <ul>
        <li>Slot: <code>left-top</code> (<code>leftEdgeBar[2]</code>, badge: <code>3</code>)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Clicking the active icon on the left EdgeBar rail collapses the panel</li>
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

export default GitPanel;
