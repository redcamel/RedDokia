import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const btnStyle: React.CSSProperties = {
  padding: '6px 11px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 12,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer'
};

export const BulkCloseMruPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  controller
}) => {
  const targetGroup = groupId ?? 'mru-group';

  return (
    <div
      style={{
        height: '100%',
        boxSizing: 'border-box',
        padding: 16,
        background: 'var(--rd-editor-bg)',
        color: 'var(--rd-text-main)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 15, fontWeight: 700 }}>{viewSpec?.title ?? viewId}</span>
        <span style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
          {viewSpec?.pinned ? 'PINNED' : viewSpec?.dirty ? 'DIRTY (UNSAVED)' : 'SAVED'}
        </span>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
        Switch between tabs to build MRU (Most-Recently-Used) history, then close the active tab or run bulk close actions below. Pinned tabs stay protected, and Close Saved preserves dirty tabs.
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" onClick={() => controller.closeOtherViews(targetGroup, viewId)} style={btnStyle}>
          closeOtherViews
        </button>
        <button type="button" onClick={() => controller.closeViewsToRight(targetGroup, viewId)} style={btnStyle}>
          closeViewsToRight
        </button>
        <button type="button" onClick={() => controller.closeSavedViews(targetGroup)} style={btnStyle}>
          closeSavedViews
        </button>
        <button type="button" onClick={() => controller.closeAllViews(targetGroup)} style={btnStyle}>
          closeAllViews
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={{ ...btnStyle, borderColor: 'var(--rd-accent)', color: 'var(--rd-accent)' }}
        >
          Restore All Tabs
        </button>
      </div>
    </div>
  );
};
