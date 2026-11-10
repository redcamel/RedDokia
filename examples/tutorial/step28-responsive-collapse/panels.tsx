import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

export const RespCenterPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.root}>
    <div style={panelStyles.titleTeal}>Step 28 · Responsive Auto-Collapse</div>
    <div style={panelStyles.monoCard}>
      Protected CenterStage: <strong>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
    <div style={panelStyles.body}>
      Use the width simulator bar above: below <strong>920px</strong> the Right sidebar collapses first; below <strong>680px</strong> Left collapses too, with +32px hysteresis on expand!
    </div>
  </div>
);

export const RespLeftPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Left Sidebar</strong>
    <div style={panelStyles.monoCard}>Auto-hides &lt; 680px ({Math.round(width)}px)</div>
  </div>
);

export const RespRightPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Right Inspector</strong>
    <div style={panelStyles.monoCard}>Auto-hides &lt; 920px ({Math.round(width)}px)</div>
  </div>
);

export const RespBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ height }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Bottom Console</strong>
    <div style={panelStyles.monoCard}>Auto-hides height &lt; 480px ({Math.round(height)}px)</div>
  </div>
);
