import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Theme & Locale Deck ('theme-switcher').
 * [KO] 테마 및 다국어 전환 데크('theme-switcher')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const ThemeSwitcherPanel: RedDokiaViewMountHandler = (
  container,
  { controller, layoutState }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 29 · CSS-First Themes &amp; Runtime i18n</div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-theme-dark>setTheme('dark')</button>
        <button type="button" class="rd-panel-btn" data-theme-light>setTheme('light')</button>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-locale-ko>setLocale('ko') · 한국어</button>
        <button type="button" class="rd-panel-btn" data-locale-en>setLocale('en') · English</button>
        <button type="button" class="rd-panel-btn" data-cmd>Open Command Palette (Ctrl+K)</button>
      </div>
    </div>
  `;

  const darkBtn =
    container.querySelector<HTMLButtonElement>('[data-theme-dark]')!;
  const lightBtn =
    container.querySelector<HTMLButtonElement>('[data-theme-light]')!;
  const koBtn = container.querySelector<HTMLButtonElement>('[data-locale-ko]')!;
  const enBtn = container.querySelector<HTMLButtonElement>('[data-locale-en]')!;

  const syncActiveButtons = (themeId: string) => {
    const locale = controller.getLocale();
    const isDark = themeId === 'dark';
    darkBtn.className = isDark
      ? 'rd-panel-btn rd-panel-btn--primary'
      : 'rd-panel-btn';
    lightBtn.className = !isDark
      ? 'rd-panel-btn rd-panel-btn--primary'
      : 'rd-panel-btn';
    koBtn.className =
      locale === 'ko' ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn';
    enBtn.className =
      locale === 'en' ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn';
  };

  syncActiveButtons(layoutState.themeId);

  darkBtn.addEventListener('click', () => {
    controller.setTheme('dark');
    syncActiveButtons('dark');
  });

  lightBtn.addEventListener('click', () => {
    controller.setTheme('light');
    syncActiveButtons('light');
  });

  koBtn.addEventListener('click', () => {
    controller.setLocale('ko');
    syncActiveButtons(controller.getLayoutState().themeId);
  });

  enBtn.addEventListener('click', () => {
    controller.setLocale('en');
    syncActiveButtons(controller.getLayoutState().themeId);
  });

  container.querySelector('[data-cmd]')!.addEventListener('click', () => {
    controller.openCommandPalette();
  });

  return {
    update: ({ layoutState: nextState }) => {
      syncActiveButtons(nextState.themeId);
    },
  };
};

export default ThemeSwitcherPanel;
