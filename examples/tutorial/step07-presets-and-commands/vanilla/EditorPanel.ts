import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Main code editor panel ('editor') demonstrating preset switching via the TopBar Layout menu and Command Palette (`Ctrl+K`).
 * [KO] 메인 코드 에디터 패널('editor')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>EngineLoop.ts (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li>Switch workspace presets (<code>Coding</code>, <code>Debug (50/50)</code>, <code>Deep Focus</code>) from the TopBar <code>Layout</code> menu or <code>Ctrl+K</code></li>
        <li>Press <code>Ctrl+K</code> to run custom commands registered in <code>commands</code></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-cmd>Command Palette (Ctrl+K)</button>
        <button type="button" data-debugger>Focus Debugger</button>
        <button type="button" data-console>Focus Console</button>
        <button type="button" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-cmd]')!.addEventListener('click', () => {
    controller.openCommandPalette();
  });
  container.querySelector('[data-debugger]')!.addEventListener('click', () => {
    controller.activateView('debugger');
  });
  container.querySelector('[data-console]')!.addEventListener('click', () => {
    controller.activateView('console');
  });
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `EngineLoop.ts (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
