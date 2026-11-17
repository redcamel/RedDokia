import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Main code editor panel ('editor') demonstrating preset switching via `applyPreset()` and the Command Palette (`Ctrl+K`).
 * [KO] 메인 코드 에디터 패널('editor')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li>Switch workspace presets (<code>Coding</code>, <code>Debug (50/50)</code>, <code>Deep Focus</code>) via <code>applyPreset()</code> or <code>Ctrl+K</code></li>
        <li>Press <code>Ctrl+K</code> to run custom commands registered in <code>commands</code></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-preset="preset-coding">Preset: Coding</button>
        <button type="button" data-preset="preset-debug">Preset: Debug (50/50)</button>
        <button type="button" data-preset="preset-focus">Preset: Deep Focus</button>
        <button type="button" data-cmd>Command Palette (Ctrl+K)</button>
        <button type="button" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetId = btn.getAttribute('data-preset');
      if (presetId) controller.applyPreset(presetId);
    });
  });
  container.querySelector('[data-cmd]')!.addEventListener('click', () => {
    controller.openCommandPalette();
  });
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Editor (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
