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

const btnStyle = (enabled = true): React.CSSProperties => ({
  padding: '6px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: enabled ? 'var(--rd-text-main)' : 'var(--rd-text-muted)',
  opacity: enabled ? 1 : 0.5,
  cursor: enabled ? 'pointer' : 'not-allowed',
  fontSize: 12,
  fontWeight: 600
});

export const TmMainPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, groupId }) => {
  const canUndo = controller.canUndoLayout();
  const canRedo = controller.canRedoLayout();

  return (
    <div style={wrapStyle}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 27 · Layout Time Machine (Undo / Redo)</div>
      <div style={cardStyle}>
        canUndoLayout(): <strong>{String(canUndo)}</strong> · canRedoLayout(): <strong>{String(canRedo)}</strong>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" style={btnStyle()} onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}>
          splitGroup(&apos;horizontal&apos;)
        </button>
        <button type="button" style={btnStyle()} onClick={() => controller.toggleLeftColumn()}>
          toggleLeftColumn()
        </button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
    <strong>Left Sidebar</strong>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12 }}>
      Structural changes (splits, docks, collapse, sash release) push snapshots onto the history stack.
    </div>
  </div>
);

export const TmDocBPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div style={wrapStyle}>
    <strong>Secondary Doc</strong>
    <div style={cardStyle}>Hosted in group: {groupId}</div>
  </div>
);
