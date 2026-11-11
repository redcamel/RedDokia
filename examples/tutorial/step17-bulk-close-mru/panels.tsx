import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const statusPillStyle: React.CSSProperties = {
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

const restoreBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  fontFamily: 'var(--rd-font-mono)',
  border: '1px solid var(--rd-accent)',
  color: 'var(--rd-accent)'
};

export const BulkCloseMruPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  controller
}) => {
  const targetGroup = groupId ?? 'mru-group';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={statusPillStyle}>
          {viewSpec?.pinned ? 'PINNED' : viewSpec?.dirty ? 'DIRTY (UNSAVED)' : 'SAVED'}
        </span>
      </div>

      <div className="rd-panel-body">
        Switch between tabs to build MRU (Most-Recently-Used) history, then close the active tab or run bulk close actions below. Pinned tabs stay protected, and Close Saved preserves dirty tabs.
      </div>

      <div className="rd-panel-row">
        <button
          type="button"
          onClick={() => controller.closeOtherViews(targetGroup, viewId)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeOtherViews
        </button>
        <button
          type="button"
          onClick={() => controller.closeViewsToRight(targetGroup, viewId)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeViewsToRight
        </button>
        <button
          type="button"
          onClick={() => controller.closeSavedViews(targetGroup)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeSavedViews
        </button>
        <button
          type="button"
          onClick={() => controller.closeAllViews(targetGroup)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeAllViews
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={restoreBtnStyle}
        >
          Restore All Tabs
        </button>
      </div>
    </div>
  );
};
