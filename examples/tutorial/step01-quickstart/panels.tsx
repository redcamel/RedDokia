import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 16,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const SECTION_COL_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
};

const CARD_STYLE: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
};

const BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const TITLE_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
};

const CODE_READOUT_STYLE: React.CSSProperties = {
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
};

const HERO_BOUNDS_STYLE: React.CSSProperties = {
  marginTop: 4,
  fontSize: 24,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)',
};

const META_MONO_STYLE: React.CSSProperties = {
  marginTop: 8,
  fontSize: 13,
  lineHeight: 1.65,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-muted)',
};

const FOOTER_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  flexWrap: 'wrap',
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

export const WelcomePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div style={SECTION_COL_STYLE}>
      <div><span style={BADGE_STYLE}>STEP 01 · QUICKSTART</span></div>
      <h3 style={TITLE_STYLE}>Declarative 2-Pane Workbench</h3>
      <p style={BODY_STYLE}>
        Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.
      </p>
    </div>
    <div style={FOOTER_ROW_STYLE}>
      <code style={CODE_READOUT_STYLE}>
        {Math.round(width)} × {Math.round(height)}px
      </code>
      <button type="button" style={BTN_STYLE} onClick={() => controller.equalizeSplit('qs-root')}>
        Equalize 50:50
      </button>
    </div>
  </div>
);

export const LiveBoundsPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div style={SECTION_COL_STYLE}>
      <div><span style={BADGE_STYLE}>LIVE GEOMETRY</span></div>
      <div style={CARD_STYLE}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--rd-text-muted)' }}>Viewport Bounds</div>
        <div style={HERO_BOUNDS_STYLE}>
          {Math.round(width)} × {Math.round(height)}px
        </div>
        <div style={META_MONO_STYLE}>
          view: {viewId} · group: {groupId ?? 'floating'}
        </div>
      </div>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
);
