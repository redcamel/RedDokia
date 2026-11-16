import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left push sidebar panel ('explorer') docked in the `left-top` EdgeSlot.
 * [KO] 좌측 분할 사이드바('explorer')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const ExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Slot: <code>left-top</code> (Push Sidebar)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Toggling via the left EdgeBar rail resizes the center grid</li>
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
