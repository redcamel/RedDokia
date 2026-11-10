import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import { panelStyles } from '../panelStyles';

const statusPillStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const restoreBtnStyle: React.CSSProperties = {
  ...panelStyles.btnMono,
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
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={statusPillStyle}>
          {viewSpec?.pinned ? 'PINNED' : viewSpec?.dirty ? 'DIRTY (UNSAVED)' : 'SAVED'}
        </span>
      </div>

      <div style={panelStyles.body}>
        Switch between tabs to build MRU (Most-Recently-Used) history, then close the active tab or run bulk close actions below. Pinned tabs stay protected, and Close Saved preserves dirty tabs.
      </div>

      <div style={panelStyles.row}>
        <button
          type="button"
          onClick={() => controller.closeOtherViews(targetGroup, viewId)}
          style={panelStyles.btnMono}
        >
          closeOtherViews
        </button>
        <button
          type="button"
          onClick={() => controller.closeViewsToRight(targetGroup, viewId)}
          style={panelStyles.btnMono}
        >
          closeViewsToRight
        </button>
        <button
          type="button"
          onClick={() => controller.closeSavedViews(targetGroup)}
          style={panelStyles.btnMono}
        >
          closeSavedViews
        </button>
        <button
          type="button"
          onClick={() => controller.closeAllViews(targetGroup)}
          style={panelStyles.btnMono}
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
