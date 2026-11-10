import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const disabledBtnStyle: React.CSSProperties = {
  ...panelStyles.btn,
  color: 'var(--rd-text-muted)',
  opacity: 0.5,
  cursor: 'not-allowed'
};

export const TmMainPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, groupId }) => {
  const canUndo = controller.canUndoLayout();
  const canRedo = controller.canRedoLayout();

  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.titleTeal}>Step 27 · Layout Time Machine (Undo / Redo)</div>
      <div style={panelStyles.monoCard}>
        canUndoLayout(): <strong>{String(canUndo)}</strong> · canRedoLayout(): <strong>{String(canRedo)}</strong>
      </div>
      <div style={panelStyles.row}>
        <button type="button" style={panelStyles.btn} onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}>
          splitGroup(&apos;horizontal&apos;)
        </button>
        <button type="button" style={panelStyles.btn} onClick={() => controller.toggleLeftColumn()}>
          toggleLeftColumn()
        </button>
      </div>
      <div style={panelStyles.row}>
        <button
          type="button"
          disabled={!canUndo}
          style={canUndo ? panelStyles.btn : disabledBtnStyle}
          onClick={() => controller.undoLayout()}
        >
          ← undoLayout() (Alt+Z)
        </button>
        <button
          type="button"
          disabled={!canRedo}
          style={canRedo ? panelStyles.btn : disabledBtnStyle}
          onClick={() => controller.redoLayout()}
        >
          redoLayout() (Alt+Shift+Z) →
        </button>
      </div>
    </div>
  );
};

export const TmSidebarPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Left Sidebar</strong>
    <div style={panelStyles.body}>
      Structural changes (splits, docks, collapse, sash release) push snapshots onto the history stack.
    </div>
  </div>
);

export const TmDocBPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Secondary Doc</strong>
    <div style={panelStyles.monoCard}>Hosted in group: {groupId}</div>
  </div>
);
