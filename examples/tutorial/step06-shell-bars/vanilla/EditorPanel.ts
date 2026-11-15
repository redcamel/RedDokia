import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating runtime theme & locale switching alongside custom TopBar and StatusBar slots.
 * [KO] 메인 에디터 패널('editor')의 순수 DOM 마운트 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, layoutState, controller }
) => {
  let nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  let nextLocale: 'ko' | 'en' = controller.getLocale() === 'ko' ? 'en' : 'ko';

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>ShellApp.tsx (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li><code>showTopBar</code> &amp; <code>showStatusBar</code> enable built-in workbench bars</li>
        <li><code>renderTopBarRight</code> &amp; <code>renderStatusBarRight</code> inject custom host actions and status items</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-theme>Switch to ${nextTheme} theme</button>
        <button type="button" data-locale>Locale: ${controller.getLocale().toUpperCase()} → ${nextLocale.toUpperCase()}</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const themeBtn = container.querySelector('[data-theme]')!;
  const localeBtn = container.querySelector('[data-locale]')!;

  themeBtn.addEventListener('click', () => {
    controller.setTheme(nextTheme);
  });
  localeBtn.addEventListener('click', () => {
    controller.setLocale(nextLocale);
  });

  return {
    update: ({ width: w, height: h, layoutState: nextState }) => {
      nextTheme = nextState.themeId === 'dark' ? 'light' : 'dark';
      nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';
      titleEl.textContent = `ShellApp.tsx (${Math.round(w)} × ${Math.round(h)}px)`;
      themeBtn.textContent = `Switch to ${nextTheme} theme`;
      localeBtn.textContent = `Locale: ${controller.getLocale().toUpperCase()} → ${nextLocale.toUpperCase()}`;
    },
  };
};

export default EditorPanel;
