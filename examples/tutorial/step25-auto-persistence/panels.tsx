import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  overflow: 'auto',
  fontSize: 13
};

const cardStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12
};

const btnStyle: React.CSSProperties = {
  padding: '6px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600
};

export const PersSidebarPanel: React.FC<RedDokiaViewRenderProps> = ({ width, controller }) => (
  <div style={wrapStyle}>
    <strong>Sidebar ({Math.round(width)}px)</strong>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.45 }}>
      Drag the sash or split panels, then click <strong>Remount</strong> above.
    </div>
    <button type="button" style={btnStyle} onClick={() => controller.resetLayout()}>
      resetLayout()
    </button>
  </div>
);

export const PersEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ layoutState, controller, groupId }) => (
  <div style={wrapStyle}>
    <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 25 · Auto Persistence &amp; Schema Version</div>
    <div style={cardStyle}>
      Active Version: <strong>{layoutState.version ?? 'default'}</strong> · Group: <strong>{groupId}</strong>
    </div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.5 }}>
      1. Resize or split panels and click <strong>Remount (Simulate Page Reload)</strong> — <code>localStorage</code> restores your exact layout.<br />
      2. Switch <code>storageVersion</code> between <code>v1</code> and <code>v2</code> — mismatched cache versions safely reset to <code>defaultLayout</code>!
    </div>
  </div>
);

export const PersNotesPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <strong>Scratchpad</strong>
    <div style={cardStyle}>
      Current Bounds: {Math.round(width)} × {Math.round(height)} px
    </div>
  </div>
);
