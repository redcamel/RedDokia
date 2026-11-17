import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating custom TopBar (`renderTopBarRight` theme switcher) and StatusBar (`renderStatusBarRight` current theme label) slots.
 * [KO] 메인 에디터 패널('editor')의 순수 DOM 마운트 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, layoutState }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li><code>showTopBar</code> &amp; <code>showStatusBar</code> enable the top workbench bar (<code>logoText</code>, <code>title</code>) and bottom status bar</li>
        <li><code>renderTopBarRight</code> renders a theme toggle button in the top-right slot</li>
        <li><code>renderStatusBarRight</code> displays the current active theme (<code data-theme-label>Theme: ${layoutState.themeId}</code>) in the bottom-right slot</li>
      </ul>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const themeLabelEl = container.querySelector('[data-theme-label]')!;

  return {
    update: ({ width: w, height: h, layoutState: nextState }) => {
      titleEl.textContent = `Editor (${Math.round(w)} × ${Math.round(h)}px)`;
      themeLabelEl.textContent = `Theme: ${nextState.themeId}`;
    },
  };
};

export default EditorPanel;
