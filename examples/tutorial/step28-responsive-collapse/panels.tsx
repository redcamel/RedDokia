import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 18,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  overflow: 'auto',
  fontSize: 14,
  lineHeight: 1.6
};

const titleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-accent-teal)'
};

const subHeadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.4,
  color: 'var(--rd-text-main)'
};

const bodyStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 14,
  lineHeight: 1.6
};

const cardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums'
};

export const RespCenterPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <div style={titleStyle}>Step 28 · Responsive Auto-Collapse</div>
    <div style={cardStyle}>
      Protected CenterStage: <strong>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
    <div style={bodyStyle}>
      Use the width simulator bar above: below <strong>920px</strong> the Right sidebar collapses first; below <strong>680px</strong> Left collapses too, with +32px hysteresis on expand!
    </div>
  </div>
);

export const RespLeftPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Left Sidebar</strong>
    <div style={cardStyle}>Auto-hides &lt; 680px ({Math.round(width)}px)</div>
  </div>
);

export const RespRightPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Right Inspector</strong>
    <div style={cardStyle}>Auto-hides &lt; 920px ({Math.round(width)}px)</div>
  </div>
);

export const RespBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ height }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Bottom Console</strong>
    <div style={cardStyle}>Auto-hides height &lt; 480px ({Math.round(height)}px)</div>
  </div>
);
