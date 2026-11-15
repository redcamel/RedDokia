import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Theme & Locale Deck panel ('theme-switcher') demonstrating runtime `setTheme()` and `setLocale()` switching.
 * [KO] 런타임 `setTheme()` 및 `setLocale()` 즉시 전환을 시연하는 테마·다국어 데크 패널('theme-switcher')입니다.
 */
export default function ThemeSwitcherPanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  const locale = controller.getLocale();
  const isDark = layoutState.themeId === 'dark';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 29 · CSS-First Themes &amp; Runtime i18n
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Switch between dark and light CSS variable themes with zero layout reflow
          [KO] 레이아웃 리플로우 없이 다크/라이트 CSS 변수 테마 즉시 전환
        */}
        <button
          type="button"
          className={
            isDark ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'
          }
          onClick={() => controller.setTheme('dark')}
        >
          setTheme(&apos;dark&apos;)
        </button>
        <button
          type="button"
          className={
            !isDark ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'
          }
          onClick={() => controller.setTheme('light')}
        >
          setTheme(&apos;light&apos;)
        </button>
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Switch UI locale between Korean ('ko') and English ('en') at runtime
          [KO] 런타임에 UI 언어를 한국어('ko')와 영어('en')로 즉시 전환
        */}
        <button
          type="button"
          className={
            locale === 'ko'
              ? 'rd-panel-btn rd-panel-btn--primary'
              : 'rd-panel-btn'
          }
          onClick={() => controller.setLocale('ko')}
        >
          setLocale(&apos;ko&apos;) · 한국어
        </button>
        <button
          type="button"
          className={
            locale === 'en'
              ? 'rd-panel-btn rd-panel-btn--primary'
              : 'rd-panel-btn'
          }
          onClick={() => controller.setLocale('en')}
        >
          setLocale(&apos;en&apos;) · English
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.openCommandPalette()}
        >
          Open Command Palette (Ctrl+K)
        </button>
      </div>
    </div>
  );
}
