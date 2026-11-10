import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const CONSOLE_OK_STYLE: React.CSSProperties = {
  color: 'var(--rd-color-success)',
  fontWeight: 600,
};

const DEBUG_WARN_STYLE: React.CSSProperties = {
  color: 'var(--rd-color-warning)',
  fontWeight: 600,
};

const CARD_META_STYLE: React.CSSProperties = {
  marginTop: 4,
  color: 'var(--rd-text-muted)',
};

export const PresetEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>COMMAND PALETTE &amp; LAYOUT PRESETS</span>
      </div>
      <h4 style={panelStyles.titleSpaced}>
        EngineLoop.ts ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p style={panelStyles.body}>
        Press <code style={panelStyles.inlineCode}>Ctrl+K</code> (or TopBar Layout menu) to switch between Coding, Debug Triage, and Deep Focus presets.
      </p>
    </div>
    <div>
      <button type="button" style={panelStyles.btnPrimary} onClick={() => controller.openCommandPalette()}>
        Open Command Palette (Ctrl+K)
      </button>
    </div>
  </div>
);

export const PresetConsolePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.rootBetween}>
    <div style={panelStyles.monoCard}>
      <div style={CONSOLE_OK_STYLE}>
        [build] 0 errors · 120fps solver active
      </div>
      <div style={CARD_META_STYLE}>
        Console viewport: {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  </div>
);

export const PresetDebuggerPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.rootBetween}>
    <div style={panelStyles.monoCard}>
      <div style={DEBUG_WARN_STYLE}>● Watch Inspector</div>
      <div style={CARD_META_STYLE}>
        frameDelta: 8.33ms · bounds: {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  </div>
);
