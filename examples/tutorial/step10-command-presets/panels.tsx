import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 10,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent)',
  border: '1px solid var(--rd-accent)',
};

export const PresetEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        COMMAND PALETTE &amp; LAYOUT PRESETS
      </div>
      <h4 style={{ margin: '6px 0', fontSize: 15 }}>
        EngineLoop.ts ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Press <code>Ctrl+K</code> (or TopBar Layout menu) to switch between Coding, Debug Triage, and Deep Focus presets.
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
    <div style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 12 }}>
      <div style={{ color: 'var(--rd-color-success)' }}>[build] 0 errors · 120fps solver active</div>
      <div style={{ marginTop: 4, color: 'var(--rd-text-muted)' }}>
        Console viewport: {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  </div>
);

export const PresetDebuggerPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={PANEL_STYLE}>
    <div style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 12 }}>
      <div style={{ color: 'var(--rd-color-warning)' }}>● Watch Inspector</div>
      <div style={{ marginTop: 6, color: 'var(--rd-text-muted)' }}>
        frameDelta: 8.33ms · bounds: {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  </div>
);
