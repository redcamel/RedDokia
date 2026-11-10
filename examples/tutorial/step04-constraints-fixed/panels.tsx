import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const SPACED_BODY_STYLE: React.CSSProperties = {
  ...panelStyles.body,
  marginTop: 8,
};

export const ConstFixedNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <span style={panelStyles.badgeTeal}>fixed: true · 170–320px</span>
      <div style={panelStyles.heroWarning}>
        {Math.round(width)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Holds pixel width when outer container resizes. Height: {Math.round(height)}px.
      </p>
    </div>
  </div>
);

export const ConstFlexStagePanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <span style={panelStyles.badgeTeal}>centerStage · minSize: 260px</span>
      <div style={panelStyles.heroBounds}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Switch container width presets above to watch Fixed Nav lock at 220px while this stage absorbs the delta.
      </p>
    </div>
    <div>
      <button type="button" style={panelStyles.btn} onClick={() => controller.resetLayout()}>
        Reset Constraints
      </button>
    </div>
  </div>
);

export const ConstSnapInspectorPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <span style={panelStyles.badgeTeal}>snap: true · min: 180px</span>
      <div style={panelStyles.heroTeal}>
        {Math.round(width)}px
      </div>
      <p style={SPACED_BODY_STYLE}>
        Drag sash right past 180px threshold to auto-snap collapse into the right EdgeBar.
      </p>
    </div>
  </div>
);
