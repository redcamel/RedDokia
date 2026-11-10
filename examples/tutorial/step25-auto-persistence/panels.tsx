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
  color: 'var(--rd-text-main)',
  fontVariantNumeric: 'tabular-nums'
};

const bodyStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 14,
  lineHeight: 1.6
};

const inlineCodeStyle: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  padding: '2px 6px',
  borderRadius: 5,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)'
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

const btnStyle: React.CSSProperties = {
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600
};

export const PersSidebarPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Sidebar ({Math.round(width)}px)</strong>
    <div style={bodyStyle}>
      Drag the sash or split panels, then click <strong>Remount</strong> above.
    </div>
    <button type="button" style={btnStyle} onClick={() => controller.resetLayout()}>
      resetLayout()
    </button>
  </div>
);

export const PersEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ layoutState, controller, groupId }) => (
  <div style={wrapStyle}>
    <div style={titleStyle}>Step 25 · Auto Persistence &amp; Schema Version</div>
    <div style={cardStyle}>
      Active Version: <strong>{layoutState.version ?? 'default'}</strong> · Group: <strong>{groupId}</strong>
    </div>
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <button
        type="button"
        style={btnStyle}
        onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
      >
        Split Right (Persisted!)
      </button>
      <button
        type="button"
        style={btnStyle}
        onClick={() => controller.floatView('pers-notes', { width: 300, height: 200 })}
      >
        Float Scratchpad
      </button>
    </div>
    <div style={bodyStyle}>
      1. Resize or split panels and click <strong>Remount (Simulate Page Reload)</strong> — <code style={inlineCodeStyle}>localStorage</code> restores your exact layout.<br />
      2. Switch <code style={inlineCodeStyle}>storageVersion</code> between <code style={inlineCodeStyle}>v1</code> and <code style={inlineCodeStyle}>v2</code> — mismatched cache versions safely reset to <code style={inlineCodeStyle}>defaultLayout</code>!
    </div>
  </div>
);

export const PersNotesPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Scratchpad</strong>
    <div style={cardStyle}>
      Current Bounds: {Math.round(width)} × {Math.round(height)} px
    </div>
  </div>
);
