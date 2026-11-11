import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

export const ThmSwitcherPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const locale = controller.getLocale();
  const isDark = layoutState.themeId === 'dark';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 29 · CSS-First Themes &amp; Runtime i18n</div>
      <div className="rd-panel-row">
        <button type="button" className={isDark ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'} onClick={() => controller.setTheme('dark')}>
          setTheme(&apos;dark&apos;)
        </button>
        <button type="button" className={!isDark ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'} onClick={() => controller.setTheme('light')}>
          setTheme(&apos;light&apos;)
        </button>
      </div>
      <div className="rd-panel-row">
        <button type="button" className={locale === 'ko' ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'} onClick={() => controller.setLocale('ko')}>
          setLocale(&apos;ko&apos;) · 한국어
        </button>
        <button type="button" className={locale === 'en' ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'} onClick={() => controller.setLocale('en')}>
          setLocale(&apos;en&apos;) · English
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => controller.openCommandPalette()}>
          Open Command Palette (Ctrl+K)
        </button>
      </div>
    </div>
  );
};

export const ThmInspectorPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Active Runtime State</strong>
    <div className="rd-panel-mono-card">
      themeId: <strong>{layoutState.themeId}</strong><br />
      locale: <strong>{controller.getLocale()}</strong>
    </div>
    <div className="rd-panel-body">
      Right-click any tab header, inspect the TopBar / StatusBar, or press <code className="rd-panel-inline-code">Ctrl+K</code> to verify instant localized UI strings and zero-JS-reflow CSS variable theming.
    </div>
  </div>
);
