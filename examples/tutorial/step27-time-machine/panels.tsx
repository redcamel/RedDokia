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

const btnStyle = (enabled = true): React.CSSProperties => ({
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: enabled ? 'var(--rd-text-main)' : 'var(--rd-text-muted)',
  opacity: enabled ? 1 : 0.5,
  cursor: enabled ? 'pointer' : 'not-allowed',
  fontSize: 13,
  fontWeight: 600
});

export const TmMainPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, groupId }) => {
  const canUndo = controller.canUndoLayout();
  const canRedo = controller.canRedoLayout();

  return (
    <div style={wrapStyle}>
      <div style={titleStyle}>Step 27 · Layout Time Machine (Undo / Redo)</div>
      <div style={cardStyle}>
        canUndoLayout(): <strong>{String(canUndo)}</strong> · canRedoLayout(): <strong>{String(canRedo)}</strong>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" style={btnStyle()} onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}>
          splitGroup(&apos;horizontal&apos;)
        </button>
        <button type="button" style={btnStyle()} onClick={() => controller.toggleLeftColumn()}>
          toggleLeftColumn()
        </button>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" disabled={!canUndo} style={btnStyle(canUndo)} onClick={() => controller.undoLayout()}>
          ← undoLayout() (Alt+Z)
        </button>
        <button type="button" disabled={!canRedo} style={btnStyle(canRedo)} onClick={() => controller.redoLayout()}>
          redoLayout() (Alt+Shift+Z) →
        </button>
      </div>
    </div>
  );
};

export const TmSidebarPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Left Sidebar</strong>
    <div style={bodyStyle}>
      Structural changes (splits, docks, collapse, sash release) push snapshots onto the history stack.
    </div>
  </div>
);

export const TmDocBPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Secondary Doc</strong>
    <div style={cardStyle}>Hosted in group: {groupId}</div>
  </div>
);
