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

const badgeBaseStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: 999,
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12,
  fontWeight: 600
};

export const PinnedTabsPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isPinned = Boolean(viewSpec?.pinned);
  const isClosable = viewSpec?.closable !== false;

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
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              ...badgeBaseStyle,
              color: isPinned ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
            }}
          >
            pinned: {String(isPinned)}
          </span>
          <span
            style={{
              ...badgeBaseStyle,
              color: 'var(--rd-text-muted)'
            }}
          >
            closable: {String(isClosable)}
          </span>
        </div>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        Pinned tabs anchor to the left side of the tab bar and resist bulk-close operations. Hover the tab strip and roll your mouse wheel to scroll horizontally across overflowing tabs.
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.togglePinView(viewId)}
          style={{
            minHeight: 34,
            padding: '8px 14px',
            borderRadius: 8,
            border: '1px solid var(--rd-accent)',
            background: isPinned ? 'var(--rd-group-header-bg)' : 'var(--rd-accent)',
            color: isPinned ? 'var(--rd-text-main)' : '#ffffff',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {isPinned ? 'Unpin Current Tab' : 'Pin Current Tab'}
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={{
            minHeight: 34,
            padding: '8px 14px',
            borderRadius: 8,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-panel-bg)',
            color: 'var(--rd-text-main)',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Reset All 8 Tabs
        </button>
      </div>
    </div>
  );
};
