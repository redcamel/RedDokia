import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Debugger & watch inspector panel ('debugger') showing frame timing and panel bounds.
 * [KO] 디버거 워치 인스펙터 패널('debugger')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const DebuggerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Watch &amp; Callstack</h3>
      <ul>
        <li>frameDelta: 8.33ms</li>
        <li data-size>Bounds: ${Math.round(width)} × ${Math.round(height)}px</li>
      </ul>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Bounds: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default DebuggerPanel;
