import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the main code editor ('editor').
 * [KO] 메인 코드 에디터 패널('editor')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal">LAYOUT PRESETS &amp; COMMAND PALETTE</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          EngineLoop.ts (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Switch workspace presets from the TopBar <strong>Layout</strong> menu or
          <code class="rd-panel-inline-code">Ctrl+K</code> Command Palette.
        </p>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-cmd>
          Open Command Palette (Ctrl+K)
        </button>
        <button type="button" class="rd-panel-btn" data-debug>Focus Debugger</button>
        <button type="button" class="rd-panel-btn" data-console>Focus Console</button>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-cmd]')!.addEventListener('click', () => {
    controller.openCommandPalette();
  });
  container.querySelector('[data-debug]')!.addEventListener('click', () => {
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
