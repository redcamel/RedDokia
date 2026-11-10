import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const PinnedTabsPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isPinned = Boolean(viewSpec?.pinned);
  const isClosable = viewSpec?.closable !== false;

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
        <div style={{ display: 'flex', gap: 6, fontFamily: 'var(--rd-font-mono)', fontSize: 11 }}>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 999,
              border: '1px solid var(--rd-border)',
              color: isPinned ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
            }}
          >
            pinned: {String(isPinned)}
          </span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 999,
              border: '1px solid var(--rd-border)',
              color: 'var(--rd-text-muted)'
            }}
          >
            closable: {String(isClosable)}
          </span>
        </div>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
        Pinned tabs anchor to the left side of the tab bar and resist bulk-close operations. Hover the tab strip and roll your mouse wheel to scroll horizontally across overflowing tabs.
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.togglePinView(viewId)}
          style={{
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-accent)',
            background: isPinned ? 'var(--rd-group-header-bg)' : 'var(--rd-accent)',
            color: isPinned ? 'var(--rd-text-main)' : '#ffffff',
            fontSize: 12,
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
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-panel-bg)',
            color: 'var(--rd-text-main)',
            fontSize: 12,
            cursor: 'pointer'
          }}
        >
          Reset All 8 Tabs
        </button>
      </div>
    </div>
  );
};
