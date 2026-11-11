import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const pillPinnedStyle: React.CSSProperties = {
  color: 'var(--rd-accent-teal)'
};

const pillMutedStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)'
};

const unpinBtnStyle: React.CSSProperties = {
  borderColor: 'var(--rd-accent)'
};

export const PinnedTabsPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isPinned = Boolean(viewSpec?.pinned);
  const isClosable = viewSpec?.closable !== false;

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <div className="rd-panel-row">
          <span className="rd-panel-pill" style={isPinned ? pillPinnedStyle : pillMutedStyle}>
            pinned: {String(isPinned)}
          </span>
          <span className="rd-panel-pill" style={pillMutedStyle}>closable: {String(isClosable)}</span>
        </div>
      </div>

      <div className="rd-panel-body">
        Pinned tabs anchor to the left side of the tab bar and resist bulk-close operations. Hover the tab strip and roll your mouse wheel to scroll horizontally across overflowing tabs.
      </div>

      <div className="rd-panel-row">
        <button
          type="button"
          onClick={() => controller.togglePinView(viewId)}
          className={isPinned ? 'rd-panel-btn' : 'rd-panel-btn rd-panel-btn--primary'}
          style={isPinned ? unpinBtnStyle : undefined}
        >
          {isPinned ? 'Unpin Current Tab' : 'Pin Current Tab'}
        </button>
        <button type="button" onClick={() => controller.resetLayout()} className="rd-panel-btn">
          Reset All 8 Tabs
        </button>
      </div>
    </div>
  );
};
