import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const rootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 20,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  overflow: 'auto'
};

const btnStyle: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  fontWeight: 600,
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
    <div style={rootStyle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '-0.015em',
            lineHeight: 1.35
          }}
        >
          {viewSpec?.title ?? viewId}
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 26,
            boxSizing: 'border-box',
            padding: '4px 10px',
            borderRadius: 999,
            border: '1px solid var(--rd-border)',
            fontSize: 12,
            fontWeight: 600,
            fontFamily: 'var(--rd-font-mono)',
            color: 'var(--rd-accent-teal)'
          }}
        >
          {viewSpec?.pinned ? 'PINNED' : viewSpec?.dirty ? 'DIRTY (UNSAVED)' : 'SAVED'}
        </span>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        Switch between tabs to build MRU (Most-Recently-Used) history, then close the active tab or run bulk close actions below. Pinned tabs stay protected, and Close Saved preserves dirty tabs.
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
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
