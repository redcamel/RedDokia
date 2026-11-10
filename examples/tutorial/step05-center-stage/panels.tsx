import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PANEL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BADGE_WARN_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-color-warning)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const BADGE_TEAL_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const TITLE_STYLE: React.CSSProperties = {
  margin: '10px 0 6px',
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)',
};

const INLINE_CODE_STYLE: React.CSSProperties = {
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
};

const BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export const EphemeralToolPanel: React.FC<RedDokiaViewRenderProps> = ({ viewId, groupId, width, height, controller }) => (
  <div style={PANEL_STYLE}>
    <div>
      <div>
        <span style={BADGE_WARN_STYLE}>NORMAL GROUP · emptyBehavior: &apos;prune&apos;</span>
      </div>
      <h4 style={TITLE_STYLE}>Auto-Pruning Group ({viewId})</h4>
      <p style={BODY_STYLE}>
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
      <div>
        <span style={BADGE_TEAL_STYLE}>PROTECTED · centerStage: true</span>
      </div>
      <h4 style={TITLE_STYLE}>CenterStage Document ({viewId})</h4>
      <p style={BODY_STYLE}>
        Closing every document tab keeps this stage alive and renders custom <code style={INLINE_CODE_STYLE}>renderEmptyCenter</code> ({Math.round(width)} × {Math.round(height)}px).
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
