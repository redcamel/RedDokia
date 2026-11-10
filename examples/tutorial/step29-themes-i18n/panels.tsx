import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 18,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  overflow: 'auto',
  fontSize: 14,
  lineHeight: 1.6
};

const titleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-accent-teal)'
};

const subHeadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.4,
  color: 'var(--rd-text-main)'
};

const bodyStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 14,
  lineHeight: 1.6
};

const inlineCodeStyle: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  padding: '2px 6px',
  borderRadius: 5,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)'
};

const cardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.65
};

const chipBtn = (active: boolean): React.CSSProperties => ({
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: `1px solid ${active ? 'var(--rd-accent)' : 'var(--rd-border)'}`,
  background: active ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)',
  color: active ? '#ffffff' : 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600
});

export const ThmSwitcherPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const locale = controller.getLocale();
  const isDark = layoutState.themeId === 'dark';

  return (
    <div style={wrapStyle}>
      <div style={titleStyle}>Step 29 · CSS-First Themes &amp; Runtime i18n</div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" style={chipBtn(isDark)} onClick={() => controller.setTheme('dark')}>
          setTheme(&apos;dark&apos;)
        </button>
        <button type="button" style={chipBtn(!isDark)} onClick={() => controller.setTheme('light')}>
          setTheme(&apos;light&apos;)
        </button>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" style={chipBtn(locale === 'ko')} onClick={() => controller.setLocale('ko')}>
          setLocale(&apos;ko&apos;) · 한국어
        </button>
        <button type="button" style={chipBtn(locale === 'en')} onClick={() => controller.setLocale('en')}>
          setLocale(&apos;en&apos;) · English
        </button>
        <button type="button" style={chipBtn(false)} onClick={() => controller.openCommandPalette()}>
          Open Command Palette (Ctrl+K)
        </button>
      </div>
    </div>
  );
};

export const ThmInspectorPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Active Runtime State</strong>
    <div style={cardStyle}>
      themeId: <strong>{layoutState.themeId}</strong><br />
      locale: <strong>{controller.getLocale()}</strong>
    </div>
    <div style={bodyStyle}>
      Right-click any tab header, inspect the TopBar / StatusBar, or press <code style={inlineCodeStyle}>Ctrl+K</code> to verify instant localized UI strings and zero-JS-reflow CSS variable theming.
    </div>
  </div>
);
