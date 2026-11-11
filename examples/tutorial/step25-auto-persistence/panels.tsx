import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

export const PersSidebarPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Sidebar ({Math.round(width)}px)</strong>
    <div className="rd-panel-body">
      Drag the sash or split panels, then click <strong>Remount</strong> above.
    </div>
    <button type="button" className="rd-panel-btn" onClick={() => controller.resetLayout()}>
      resetLayout()
    </button>
  </div>
);

export const PersEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ layoutState, controller, groupId }) => (
  <div className="rd-panel-root">
    <div className="rd-panel-title rd-panel-title--teal">Step 25 · Auto Persistence &amp; Schema Version</div>
    <div className="rd-panel-mono-card">
      Active Version: <strong>{layoutState.version ?? 'default'}</strong> · Group: <strong>{groupId}</strong>
    </div>
    <div className="rd-panel-row">
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
      >
        Split Right (Persisted!)
      </button>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.floatView('pers-notes', { width: 300, height: 200 })}
      >
        Float Scratchpad
      </button>
    </div>
    <div className="rd-panel-body">
      1. Resize or split panels and click <strong>Remount (Simulate Page Reload)</strong> — <code className="rd-panel-inline-code">localStorage</code> restores your exact layout.<br />
      2. Switch <code className="rd-panel-inline-code">storageVersion</code> between <code className="rd-panel-inline-code">v1</code> and <code className="rd-panel-inline-code">v2</code> — mismatched cache versions safely reset to <code className="rd-panel-inline-code">defaultLayout</code>!
    </div>
  </div>
);

export const PersNotesPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Scratchpad</strong>
    <div className="rd-panel-mono-card">
      Current Bounds: {Math.round(width)} × {Math.round(height)} px
    </div>
  </div>
);
