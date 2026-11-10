import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

export const EphemeralToolPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeWarning}>NORMAL GROUP · emptyBehavior: &apos;prune&apos;</span>
      </div>
      <h4 style={panelStyles.titleSpaced}>Auto-Pruning Group ({viewId})</h4>
      <p style={panelStyles.body}>
        Close all tabs in this group and it vanishes automatically ({Math.round(width)} × {Math.round(height)}px).
      </p>
    </div>
    {groupId && (
      <div>
        <button type="button" style={panelStyles.btn} onClick={() => controller.closeAllViews(groupId)}>
          Close All Tool Tabs (Prune)
        </button>
      </div>
    )}
  </div>
);

export const CenterDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>PROTECTED · centerStage: true</span>
      </div>
      <h4 style={panelStyles.titleSpaced}>CenterStage Document ({viewId})</h4>
      <p style={panelStyles.body}>
        Closing every document tab keeps this stage alive and renders custom <code style={panelStyles.inlineCode}>renderEmptyCenter</code> ({Math.round(width)} × {Math.round(height)}px).
      </p>
    </div>
    <div style={panelStyles.row}>
      {groupId && (
        <button type="button" style={panelStyles.btn} onClick={() => controller.closeAllViews(groupId)}>
          Close All Center Tabs
        </button>
      )}
      <button type="button" style={panelStyles.btn} onClick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
);
