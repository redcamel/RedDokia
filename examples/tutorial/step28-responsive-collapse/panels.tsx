import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

export const RespCenterPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root">
    <div className="rd-panel-title rd-panel-title--teal">Step 28 · Responsive Auto-Collapse</div>
    <div className="rd-panel-mono-card">
      Protected CenterStage: <strong>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
    <div className="rd-panel-body">
      Use the width simulator bar above: below <strong>920px</strong> the Right sidebar collapses first; below <strong>680px</strong> Left collapses too, with +32px hysteresis on expand!
    </div>
  </div>
);

export const RespLeftPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Left Sidebar</strong>
    <div className="rd-panel-mono-card">Auto-hides &lt; 680px ({Math.round(width)}px)</div>
  </div>
);

export const RespRightPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Right Inspector</strong>
    <div className="rd-panel-mono-card">Auto-hides &lt; 920px ({Math.round(width)}px)</div>
  </div>
);

export const RespBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ height }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Bottom Console</strong>
    <div className="rd-panel-mono-card">Auto-hides height &lt; 480px ({Math.round(height)}px)</div>
  </div>
);
