import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Bottom build console panel ('console') displaying live viewport bounds.
 * [KO] 하단 빌드 콘솔 패널('console')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const ConsolePanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Build Console</h3>
      <ul>
        <li>Status: 0 errors · 120fps solver active</li>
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

export default ConsolePanel;
