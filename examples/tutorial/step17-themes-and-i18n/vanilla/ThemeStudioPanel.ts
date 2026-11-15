import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Vanilla TypeScript view mount handler for Theme & i18n Studio (`ThemeStudioPanel`).
 * [KO] 테마 및 다국어 제어 스튜디오(`ThemeStudioPanel`)의 Vanilla TypeScript 뷰 마운트 핸들러입니다.
 */
export const ThemeStudioPanel: RedDokiaViewMountHandler = (container, ctx) => {
  const render = (nextCtx = ctx) => {
    const activeTheme = nextCtx.layoutState.themeId;
    const activeLocale = nextCtx.controller.getLocale();

    container.innerHTML = `
      <div style="padding: 16px; display: flex; flex-direction: column; gap: 14px; font-size: 13px; color: var(--rd-text-main)">
        <div>
          <div style="font-weight: 700; font-size: 15px; margin-bottom: 4px">Theme &amp; i18n Studio</div>
          <div style="color: var(--rd-text-muted); font-size: 12px">
            Switch built-in themes and UI languages at runtime, or override specific design tokens and dictionary strings via options.
          </div>
        </div>

        <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 8px">
          <div style="display: flex; justify-content: space-between; align-items: center">
            <span style="font-weight: 600">1. Built-in Theme</span>
            <code style="font-size: 11px; color: var(--rd-accent)">themeId: '${activeTheme}'</code>
          </div>
          <div style="display: flex; gap: 8px">
            <button type="button" data-theme="dark" style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer">
              Dark Theme
            </button>
            <button type="button" data-theme="light" style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer">
              Light Theme
            </button>
          </div>
        </div>

        <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 8px">
          <div style="display: flex; justify-content: space-between; align-items: center">
            <span style="font-weight: 600">2. Runtime Locale (i18n)</span>
            <code style="font-size: 11px; color: var(--rd-accent-teal)">getLocale(): '${activeLocale}'</code>
          </div>
          <div style="display: flex; gap: 8px">
            <button type="button" data-locale="ko" style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer">
              한국어 (ko)
            </button>
            <button type="button" data-locale="en" style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer">
              English (en)
            </button>
          </div>
          <div style="font-size: 11.5px; color: var(--rd-text-muted)">
            Tip: After switching, open the TopBar <strong>View / Layout</strong> menus or right-click any tab header to compare Korean vs. English UI labels!
          </div>
        </div>

        <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-size: 12px; line-height: 1.6">
          <div style="font-weight: 600; margin-bottom: 4px">3. Granular Option Overrides</div>
          <div style="color: var(--rd-text-muted)">
            Pass <code>customTheme: { accent: '#8b5cf6', islandRadius: '12px' }</code> to override individual CSS tokens, and <code>localeStrings: { emptyCenterMessage: '...' }</code> to customize specific UI strings.
          </div>
        </div>
      </div>
    `;

    container
      .querySelector('[data-theme="dark"]')
      ?.addEventListener('click', () => nextCtx.controller.setTheme('dark'));
    container
      .querySelector('[data-theme="light"]')
      ?.addEventListener('click', () => nextCtx.controller.setTheme('light'));
    container
      .querySelector('[data-locale="ko"]')
      ?.addEventListener('click', () => {
        nextCtx.controller.setLocale('ko');
        render(nextCtx);
      });
    container
      .querySelector('[data-locale="en"]')
      ?.addEventListener('click', () => {
        nextCtx.controller.setLocale('en');
        render(nextCtx);
      });
  };

  render(ctx);

  return {
    update: (nextCtx) => render(nextCtx),
    unmount: () => {
      container.innerHTML = '';
    },
  };
};

export default ThemeStudioPanel;
