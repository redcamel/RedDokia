import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BADGE_TEAL_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const BADGE_ACCENT_STYLE: React.CSSProperties = {
  ...BADGE_TEAL_STYLE,
  color: 'var(--rd-accent)',
};

const TITLE_STYLE: React.CSSProperties = {
  margin: '10px 0 6px',
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  fontVariantNumeric: 'tabular-nums',
};

const BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
};

const INLINE_CODE_STYLE: React.CSSProperties = {
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
};

const BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const ChromeNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div>
        <span style={BADGE_TEAL_STYLE}>
          SIDEBAR · {Math.round(width)} × {Math.round(height)}px
        </span>
      </div>
      <p style={{ ...BODY_STYLE, marginTop: 10 }}>
        Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
      </p>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.toggleLeftColumn()}>
        Hide Sidebar
      </button>
    </div>
  </div>
);

export const ChromeEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, layoutState, controller }) => {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  const nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';

  return (
    <div style={PANEL_STYLE}>
      <div>
        <div>
          <span style={BADGE_ACCENT_STYLE}>CUSTOM SHELL CHROME SLOTS</span>
        </div>
        <h4 style={TITLE_STYLE}>
          RedDokia Cloud Studio ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p style={BODY_STYLE}>
          Inspect the custom <code style={INLINE_CODE_STYLE}>logoText=&quot;CS&quot;</code>, TopBar right actions, and StatusBar telemetry badge below.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" style={BTN_STYLE} onClick={() => controller.setTheme(nextTheme)}>
          Switch to {nextTheme} theme
        </button>
        <button type="button" style={BTN_STYLE} onClick={() => controller.setLocale(nextLocale)}>
          Locale: {controller.getLocale().toUpperCase()} → {nextLocale.toUpperCase()}
        </button>
      </div>
    </div>
  );
};
