import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

export const PersSidebarPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Sidebar ({Math.round(width)}px)</strong>
    <div style={panelStyles.body}>
      Drag the sash or split panels, then click <strong>Remount</strong> above.
    </div>
    <button type="button" style={panelStyles.btn} onClick={() => controller.resetLayout()}>
      resetLayout()
    </button>
  </div>
);

export const PersEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ layoutState, controller, groupId }) => (
  <div style={panelStyles.root}>
    <div style={panelStyles.titleTeal}>Step 25 · Auto Persistence &amp; Schema Version</div>
    <div style={panelStyles.monoCard}>
      Active Version: <strong>{layoutState.version ?? 'default'}</strong> · Group: <strong>{groupId}</strong>
    </div>
    <div style={panelStyles.row}>
      <button
        type="button"
        style={panelStyles.btn}
        onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
      >
        Split Right (Persisted!)
      </button>
      <button
        type="button"
        style={panelStyles.btn}
        onClick={() => controller.floatView('pers-notes', { width: 300, height: 200 })}
      >
        Float Scratchpad
      </button>
    </div>
    <div style={panelStyles.body}>
      1. Resize or split panels and click <strong>Remount (Simulate Page Reload)</strong> — <code style={panelStyles.inlineCode}>localStorage</code> restores your exact layout.<br />
      2. Switch <code style={panelStyles.inlineCode}>storageVersion</code> between <code style={panelStyles.inlineCode}>v1</code> and <code style={panelStyles.inlineCode}>v2</code> — mismatched cache versions safely reset to <code style={panelStyles.inlineCode}>defaultLayout</code>!
    </div>
  </div>
);

export const PersNotesPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Scratchpad</strong>
    <div style={panelStyles.monoCard}>
      Current Bounds: {Math.round(width)} × {Math.round(height)} px
    </div>
  </div>
);
