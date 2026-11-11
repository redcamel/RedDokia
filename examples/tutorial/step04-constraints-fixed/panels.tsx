import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const SPACED_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 8,
};

export const ConstFixedNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <span className="rd-panel-badge rd-panel-badge--teal">fixed: true · 170–320px</span>
      <div className="rd-panel-hero rd-panel-hero--warning">
        {Math.round(width)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Holds pixel width when outer container resizes. Height: {Math.round(height)}px.
      </p>
    </div>
  </div>
);

export const ConstFlexStagePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <span className="rd-panel-badge rd-panel-badge--teal">centerStage · minSize: 260px</span>
      <div className="rd-panel-hero">
        {Math.round(width)} × {Math.round(height)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Switch container width presets above to watch Fixed Nav lock at 220px while this stage absorbs the delta.
      </p>
    </div>
    <div>
      <button type="button" className="rd-panel-btn" onClick={() => controller.resetLayout()}>
        Reset Constraints
      </button>
    </div>
  </div>
);

export const ConstSnapInspectorPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <span className="rd-panel-badge rd-panel-badge--teal">snap: true · min: 180px</span>
      <div className="rd-panel-hero rd-panel-hero--teal">
        {Math.round(width)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Drag sash right past 180px threshold to auto-snap collapse into the right EdgeBar.
      </p>
    </div>
  </div>
);
