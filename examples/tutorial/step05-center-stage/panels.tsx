import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

export const EphemeralToolPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--warning">NORMAL GROUP · emptyBehavior: &apos;prune&apos;</span>
      </div>
      <h4 className="rd-panel-title rd-panel-title--spaced">Auto-Pruning Group ({viewId})</h4>
      <p className="rd-panel-body">
        Close all tabs in this group and it vanishes automatically ({Math.round(width)} × {Math.round(height)}px).
      </p>
    </div>
    {groupId && (
      <div>
        <button type="button" className="rd-panel-btn" onClick={() => controller.closeAllViews(groupId)}>
          Close All Tool Tabs (Prune)
        </button>
      </div>
    )}
  </div>
);

export const CenterDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">PROTECTED · centerStage: true</span>
      </div>
      <h4 className="rd-panel-title rd-panel-title--spaced">CenterStage Document ({viewId})</h4>
      <p className="rd-panel-body">
        Closing every document tab keeps this stage alive and renders custom <code className="rd-panel-inline-code">renderEmptyCenter</code> ({Math.round(width)} × {Math.round(height)}px).
      </p>
    </div>
    <div className="rd-panel-row">
      {groupId && (
        <button type="button" className="rd-panel-btn" onClick={() => controller.closeAllViews(groupId)}>
          Close All Center Tabs
        </button>
      )}
      <button type="button" className="rd-panel-btn" onClick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
);
