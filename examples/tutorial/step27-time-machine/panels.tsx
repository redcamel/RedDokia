import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const disabledBtnStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  opacity: 0.5,
  cursor: 'not-allowed'
};

export const TmMainPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, groupId }) => {
  const canUndo = controller.canUndoLayout();
  const canRedo = controller.canRedoLayout();

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 27 · Layout Time Machine (Undo / Redo)</div>
      <div className="rd-panel-mono-card">
        canUndoLayout(): <strong>{String(canUndo)}</strong> · canRedoLayout(): <strong>{String(canRedo)}</strong>
      </div>
      <div className="rd-panel-row">
        <button type="button" className="rd-panel-btn" onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}>
          splitGroup(&apos;horizontal&apos;)
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => controller.toggleLeftColumn()}>
          toggleLeftColumn()
        </button>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          disabled={!canUndo}
          className="rd-panel-btn"
          style={canUndo ? undefined : disabledBtnStyle}
          onClick={() => controller.undoLayout()}
        >
          ← undoLayout() (Alt+Z)
        </button>
        <button
          type="button"
          disabled={!canRedo}
          className="rd-panel-btn"
          style={canRedo ? undefined : disabledBtnStyle}
          onClick={() => controller.redoLayout()}
        >
          redoLayout() (Alt+Shift+Z) →
        </button>
      </div>
    </div>
  );
};

export const TmSidebarPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Left Sidebar</strong>
    <div className="rd-panel-body">
      Structural changes (splits, docks, collapse, sash release) push snapshots onto the history stack.
    </div>
  </div>
);

export const TmDocBPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Secondary Doc</strong>
    <div className="rd-panel-mono-card">Hosted in group: {groupId}</div>
  </div>
);
