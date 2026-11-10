import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

export const ThmSwitcherPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const locale = controller.getLocale();
  const isDark = layoutState.themeId === 'dark';

  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.titleTeal}>Step 29 · CSS-First Themes &amp; Runtime i18n</div>
      <div style={panelStyles.row}>
        <button type="button" style={isDark ? panelStyles.btnPrimary : panelStyles.btn} onClick={() => controller.setTheme('dark')}>
          setTheme(&apos;dark&apos;)
        </button>
        <button type="button" style={!isDark ? panelStyles.btnPrimary : panelStyles.btn} onClick={() => controller.setTheme('light')}>
          setTheme(&apos;light&apos;)
        </button>
      </div>
      <div style={panelStyles.row}>
        <button type="button" style={locale === 'ko' ? panelStyles.btnPrimary : panelStyles.btn} onClick={() => controller.setLocale('ko')}>
          setLocale(&apos;ko&apos;) · 한국어
        </button>
        <button type="button" style={locale === 'en' ? panelStyles.btnPrimary : panelStyles.btn} onClick={() => controller.setLocale('en')}>
          setLocale(&apos;en&apos;) · English
        </button>
        <button type="button" style={panelStyles.btn} onClick={() => controller.openCommandPalette()}>
          Open Command Palette (Ctrl+K)
        </button>
      </div>
    </div>
  );
};

export const ThmInspectorPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Active Runtime State</strong>
    <div style={panelStyles.monoCard}>
      themeId: <strong>{layoutState.themeId}</strong><br />
      locale: <strong>{controller.getLocale()}</strong>
    </div>
    <div style={panelStyles.body}>
      Right-click any tab header, inspect the TopBar / StatusBar, or press <code style={panelStyles.inlineCode}>Ctrl+K</code> to verify instant localized UI strings and zero-JS-reflow CSS variable theming.
    </div>
  </div>
);
