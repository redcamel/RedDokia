import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 12,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const EphemeralToolPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-color-warning)' }}>
        NORMAL GROUP · emptyBehavior: &apos;prune&apos;
      </div>
      <h4 style={{ margin: '6px 0', fontSize: 14 }}>Auto-Pruning Group ({viewId})</h4>
      <p style={{ margin: 0, fontSize: 12, color: 'var(--rd-text-muted)' }}>
        Close all tabs in this group and it vanishes automatically ({Math.round(width)} × {Math.round(height)}px).
      </p>
    </div>
    {groupId && (
      <div>
        <button type="button" style={BTN_STYLE} onClick={() => controller.closeAllViews(groupId)}>
          Close All Tool Tabs (Prune)
        </button>
      </div>
    )}
  </div>
);

export const CenterDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        PROTECTED · centerStage: true
      </div>
      <h4 style={{ margin: '6px 0', fontSize: 15 }}>CenterStage Document ({viewId})</h4>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Closing every document tab keeps this stage alive and renders custom <code>renderEmptyCenter</code> ({Math.round(width)} × {Math.round(height)}px).
      </p>
    </div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {groupId && (
        <button type="button" style={BTN_STYLE} onClick={() => controller.closeAllViews(groupId)}>
          Close All Center Tabs
        </button>
      )}
      <button type="button" style={BTN_STYLE} onClick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
);
