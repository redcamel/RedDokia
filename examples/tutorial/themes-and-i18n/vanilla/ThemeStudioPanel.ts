import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Vanilla TypeScript view mount handler for Theme Studio (`ThemeStudioPanel`).
 * [KO] 테마 및 다국어 제어 스튜디오(`ThemeStudioPanel`)의 Vanilla TypeScript 뷰 마운트 핸들러입니다.
 */
export const ThemeStudioPanel: RedDokiaViewMountHandler = (container, ctx) => {
  let currentCtx = ctx;

  container.innerHTML = `
    <div style="padding: 16px; display: flex; flex-direction: column; gap: 14px; font-size: 13px; color: var(--rd-text-main)">
      <div>
        <div style="font-weight: 700; font-size: 15px; margin-bottom: 4px">Theme Studio</div>
        <div style="color: var(--rd-text-muted); font-size: 12px">
          Switch built-in themes and UI languages at runtime, or override specific design tokens and dictionary strings via options.
        </div>
      </div>

      <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 8px">
        <div style="display: flex; justify-content: space-between; align-items: center">
          <span style="font-weight: 600">1. Built-in Theme</span>
          <code data-theme-code style="font-size: 11px; color: var(--rd-accent)"></code>
        </div>
        <div style="display: flex; gap: 8px">
          <button type="button" data-theme="dark">Dark Theme</button>
          <button type="button" data-theme="light">Light Theme</button>
        </div>
      </div>

      <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 8px">
        <div style="display: flex; justify-content: space-between; align-items: center">
          <span style="font-weight: 600">2. Runtime Locale (i18n)</span>
          <code data-locale-code style="font-size: 11px; color: var(--rd-accent-teal)"></code>
        </div>
        <div style="display: flex; gap: 8px">
          <button type="button" data-locale="ko">한국어 (ko)</button>
          <button type="button" data-locale="en">English (en)</button>
        </div>
        <div style="font-size: 11.5px; color: var(--rd-text-muted)">
          Tip: After switching, open the TopBar <strong>View / Layout</strong> menus or right-click any tab header to compare Korean vs. English UI labels!
        </div>
      </div>

      <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-size: 12px; line-height: 1.6">
        <div style="font-weight: 600; margin-bottom: 4px">3. Granular Option Overrides</div>
        <div style="color: var(--rd-text-muted)">
          Pass <code>customTheme: { accent: '#6366f1', islandRadius: '10px' }</code> to override individual CSS tokens, and <code>localeStrings: { searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...' }</code> to customize specific UI strings.
        </div>
      </div>
    </div>
  `;

  const themeCodeEl = container.querySelector('[data-theme-code]')!;
  const localeCodeEl = container.querySelector('[data-locale-code]')!;

  const syncDom = (nextCtx = currentCtx) => {
    currentCtx = nextCtx;
    themeCodeEl.textContent = `themeId: '${nextCtx.layoutState.themeId}'`;
    localeCodeEl.textContent = `getLocale(): '${nextCtx.controller.getLocale()}'`;
  };

  container
    .querySelector('[data-theme="dark"]')
    ?.addEventListener('click', () => currentCtx.controller.setTheme('dark'));
  container
    .querySelector('[data-theme="light"]')
    ?.addEventListener('click', () => currentCtx.controller.setTheme('light'));
  container
    .querySelector('[data-locale="ko"]')
    ?.addEventListener('click', () => {
      currentCtx.controller.setLocale('ko');
      syncDom(currentCtx);
    });
  container
    .querySelector('[data-locale="en"]')
    ?.addEventListener('click', () => {
      currentCtx.controller.setLocale('en');
      syncDom(currentCtx);
    });

  syncDom(ctx);

  return {
    update: (nextCtx) => syncDom(nextCtx),
    unmount: () => {
      container.innerHTML = '';
    },
  };
};

export default ThemeStudioPanel;
