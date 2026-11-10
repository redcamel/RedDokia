import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import { panelStyles } from '../panelStyles';

const pillProtectedStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const pillImmediateStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-text-muted)'
};

const reopenBtnStyle: React.CSSProperties = {
  ...panelStyles.btn,
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-muted)'
};

export const CloseGuardPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={isDirty ? pillProtectedStyle : pillImmediateStyle}>
          {isDirty ? 'dirty: true (Protected)' : 'dirty: false (Immediate Close)'}
        </span>
      </div>

      <div style={panelStyles.body}>
        Click the tab close button (● / ×) or press middle-click. Unsaved tabs intercept closure via an async Promise&lt;boolean&gt; guard in onBeforeCloseView.
      </div>

      <div style={panelStyles.row}>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
          style={panelStyles.btn}
        >
          Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
        </button>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
          style={panelStyles.btnPrimary}
        >
          Attempt Close Tab
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={reopenBtnStyle}
        >
          Reopen All
        </button>
      </div>
    </div>
  );
};
