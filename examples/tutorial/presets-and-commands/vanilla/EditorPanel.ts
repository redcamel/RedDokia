import type { RedDokiaViewMountHandler } from 'reddokia';
import {
  debugLayoutSchema,
  focusLayoutSchema,
  layoutSchema,
} from '../layoutSchema';

/**
 * [EN] Main code editor panel ('editor') demonstrating layout switching via `setLayout()` and the Command Palette (`Ctrl+K`).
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
        <li>Switch workspace layouts (<code>Coding</code>, <code>Debug (50/50)</code>, <code>Deep Focus</code>) via <code>setLayout()</code> or <code>Ctrl+K</code></li>
        <li>Press <code>Ctrl+K</code> to run custom commands registered in <code>commands</code></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-layout="coding">Layout: Coding</button>
        <button type="button" data-layout="debug">Layout: Debug (50/50)</button>
        <button type="button" data-layout="focus">Layout: Deep Focus</button>
        <button type="button" data-cmd>Command Palette (Ctrl+K)</button>
        <button type="button" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-layout="coding"]')!.addEventListener('click', () => {
    controller.setLayout(layoutSchema);
  });
  container.querySelector('[data-layout="debug"]')!.addEventListener('click', () => {
    controller.setLayout(debugLayoutSchema);
  });
  container.querySelector('[data-layout="focus"]')!.addEventListener('click', () => {
    controller.setLayout(focusLayoutSchema);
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
