import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const WRAP_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 12,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const CHIP_STYLE: React.CSSProperties = {
  display: 'inline-block',
  padding: '2px 8px',
  borderRadius: 6,
  fontSize: 11,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '5px 10px',
  borderRadius: 6,
  fontSize: 11.5,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const ConstFixedNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={WRAP_STYLE}>
    <div>
      <span style={CHIP_STYLE}>fixed: true · 170–320px</span>
      <div style={{ marginTop: 10, fontSize: 20, fontWeight: 700, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-color-warning)' }}>
        {Math.round(width)}px
      </div>
      <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--rd-text-muted)' }}>
        Holds pixel width when outer container resizes. Height: {Math.round(height)}px.
      </p>
    </div>
  </div>
);

export const ConstFlexStagePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={WRAP_STYLE}>
    <div>
      <span style={CHIP_STYLE}>centerStage · minSize: 260px</span>
      <div style={{ marginTop: 10, fontSize: 22, fontWeight: 700, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
      <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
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
      <div style={{ marginTop: 10, fontSize: 20, fontWeight: 700, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        {Math.round(width)}px
      </div>
      <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--rd-text-muted)' }}>
        Drag sash right past 180px threshold to auto-snap collapse into the right EdgeBar.
      </p>
    </div>
  </div>
);
