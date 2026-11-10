import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const WRAP_STYLE: React.CSSProperties = {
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

const CHIP_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)',
};

const BODY_STYLE: React.CSSProperties = {
  margin: '8px 0 0',
  fontSize: 14,
  lineHeight: 1.6,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)',
};

const HERO_FIXED_STYLE: React.CSSProperties = {
  marginTop: 12,
  fontSize: 22,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-color-warning)',
};

const HERO_STAGE_STYLE: React.CSSProperties = {
  marginTop: 12,
  fontSize: 24,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)',
};

const HERO_SNAP_STYLE: React.CSSProperties = {
  marginTop: 12,
  fontSize: 22,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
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

export const ConstFixedNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={WRAP_STYLE}>
    <div>
      <span style={CHIP_STYLE}>fixed: true · 170–320px</span>
      <div style={HERO_FIXED_STYLE}>
        {Math.round(width)}px
      </div>
      <p style={BODY_STYLE}>
        Holds pixel width when outer container resizes. Height: {Math.round(height)}px.
      </p>
    </div>
  </div>
);

export const ConstFlexStagePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={WRAP_STYLE}>
    <div>
      <span style={CHIP_STYLE}>centerStage · minSize: 260px</span>
      <div style={HERO_STAGE_STYLE}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
      <p style={BODY_STYLE}>
        Switch container width presets above to watch Fixed Nav lock at 220px while this stage absorbs the delta.
      </p>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.resetLayout()}>
        Reset Constraints
      </button>
    </div>
  </div>
);

export const ConstSnapInspectorPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={WRAP_STYLE}>
    <div>
      <span style={CHIP_STYLE}>snap: true · min: 180px</span>
      <div style={HERO_SNAP_STYLE}>
        {Math.round(width)}px
      </div>
      <p style={BODY_STYLE}>
        Drag sash right past 180px threshold to auto-snap collapse into the right EdgeBar.
      </p>
    </div>
  </div>
);
