import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Bottom push panel ('terminal') docked in the `bottom` EdgeSlot.
 * [KO] 하단 터미널 패널('terminal')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const TerminalPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Terminal</h3>
      <ul>
        <li>Slot: <code>bottom</code> (Push Panel)</li>
        <li data-size>Viewport: ${Math.round(width)} × ${Math.round(height)}px</li>
      </ul>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Viewport: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default TerminalPanel;
