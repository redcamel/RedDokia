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

const CARD_STYLE: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
};

const BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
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
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent)',
  border: '1px solid var(--rd-accent)',
};

export const PresetEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div>
        <span style={BADGE_STYLE}>COMMAND PALETTE &amp; LAYOUT PRESETS</span>
      </div>
      <h4 style={TITLE_STYLE}>
        EngineLoop.ts ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p style={BODY_STYLE}>
        Press <code style={INLINE_CODE_STYLE}>Ctrl+K</code> (or TopBar Layout menu) to switch between Coding, Debug Triage, and Deep Focus presets.
      </p>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.openCommandPalette()}>
        Open Command Palette (Ctrl+K)
      </button>
    </div>
  </div>
);

export const PresetConsolePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={PANEL_STYLE}>
    <div style={CARD_STYLE}>
      <div style={{ color: 'var(--rd-color-success)', fontWeight: 600 }}>
        [build] 0 errors · 120fps solver active
      </div>
      <div style={{ marginTop: 4, color: 'var(--rd-text-muted)' }}>
        Console viewport: {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  </div>
);

export const PresetDebuggerPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={PANEL_STYLE}>
    <div style={CARD_STYLE}>
      <div style={{ color: 'var(--rd-color-warning)', fontWeight: 600 }}>● Watch Inspector</div>
      <div style={{ marginTop: 4, color: 'var(--rd-text-muted)' }}>
        frameDelta: 8.33ms · bounds: {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  </div>
);
