import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 12,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const ChromeNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        SIDEBAR · {Math.round(width)} × {Math.round(height)}px
      </div>
      <p style={{ marginTop: 8, fontSize: 12, color: 'var(--rd-text-muted)' }}>
        Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
      </p>
    </div>
    <button type="button" style={BTN_STYLE} onClick={() => controller.toggleLeftColumn()}>
      Hide Sidebar
    </button>
  </div>
);

export const ChromeEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, layoutState, controller }) => {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  const nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';

  return (
    <div style={PANEL_STYLE}>
      <div>
        <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
          CUSTOM SHELL CHROME SLOTS
        </div>
        <h4 style={{ margin: '6px 0', fontSize: 16 }}>
          RedDokia Cloud Studio ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
          Inspect the custom <code>logoText=&quot;CS&quot;</code>, TopBar right actions, and StatusBar telemetry badge below.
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
