import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  overflow: 'auto',
  fontSize: 13
};

const cardStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12
};

const chipBtn = (active: boolean): React.CSSProperties => ({
  padding: '6px 11px',
  borderRadius: 6,
  border: `1px solid ${active ? 'var(--rd-accent)' : 'var(--rd-border)'}`,
  background: active ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)',
  color: active ? '#ffffff' : 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600
});

export const ThmSwitcherPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const locale = controller.getLocale();
  const isDark = layoutState.themeId === 'dark';

  return (
    <div style={wrapStyle}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 29 · CSS-First Themes &amp; Runtime i18n</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" style={chipBtn(isDark)} onClick={() => controller.setTheme('dark')}>
          setTheme(&apos;dark&apos;)
        </button>
        <button type="button" style={chipBtn(!isDark)} onClick={() => controller.setTheme('light')}>
          setTheme(&apos;light&apos;)
        </button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
    <strong>Active Runtime State</strong>
    <div style={cardStyle}>
      themeId: <strong>{layoutState.themeId}</strong><br />
      locale: <strong>{controller.getLocale()}</strong>
    </div>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.5 }}>
      Right-click any tab header, inspect the TopBar / StatusBar, or press <code>Ctrl+K</code> to verify instant localized UI strings and zero-JS-reflow CSS variable theming.
    </div>
  </div>
);
