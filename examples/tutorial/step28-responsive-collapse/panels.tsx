import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 12,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  overflow: 'auto',
  fontSize: 13
};

const badgeStyle: React.CSSProperties = {
  padding: 8,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 11
};

export const RespCenterPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 28 · Responsive Auto-Collapse</div>
    <div style={badgeStyle}>
      Protected CenterStage: {Math.round(width)} × {Math.round(height)} px
    </div>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.45 }}>
      Use the width simulator bar above: below <strong>920px</strong> the Right sidebar collapses first; below <strong>680px</strong> Left collapses too, with +32px hysteresis on expand!
    </div>
  </div>
);

export const RespLeftPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={wrapStyle}>
    <strong>Left Sidebar</strong>
    <div style={badgeStyle}>Auto-hides &lt; 680px ({Math.round(width)}px)</div>
  </div>
);

export const RespRightPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={wrapStyle}>
    <strong>Right Inspector</strong>
    <div style={badgeStyle}>Auto-hides &lt; 920px ({Math.round(width)}px)</div>
  </div>
);

export const RespBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ height }) => (
  <div style={wrapStyle}>
    <strong>Bottom Console</strong>
    <div style={badgeStyle}>Auto-hides height &lt; 480px ({Math.round(height)}px)</div>
  </div>
);
