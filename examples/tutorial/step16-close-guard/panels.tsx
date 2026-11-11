import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const pillProtectedStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)'
};

const pillImmediateStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-muted)'
};

const reopenBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  border: '1px solid var(--rd-border)',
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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={isDirty ? pillProtectedStyle : pillImmediateStyle}>
          {isDirty ? 'dirty: true (Protected)' : 'dirty: false (Immediate Close)'}
        </span>
      </div>

      <div className="rd-panel-body">
        Click the tab close button (● / ×) or press middle-click. Unsaved tabs intercept closure via an async Promise&lt;boolean&gt; guard in onBeforeCloseView.
      </div>

      <div className="rd-panel-row">
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
          className="rd-panel-btn"
        >
          Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
        </button>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
          className="rd-panel-btn rd-panel-btn--primary"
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
