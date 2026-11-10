import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const pillPinnedStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const pillMutedStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-text-muted)'
};

const unpinBtnStyle: React.CSSProperties = {
  ...panelStyles.btn,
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
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <div style={panelStyles.row}>
          <span style={isPinned ? pillPinnedStyle : pillMutedStyle}>
            pinned: {String(isPinned)}
          </span>
          <span style={pillMutedStyle}>closable: {String(isClosable)}</span>
        </div>
      </div>

      <div style={panelStyles.body}>
        Pinned tabs anchor to the left side of the tab bar and resist bulk-close operations. Hover the tab strip and roll your mouse wheel to scroll horizontally across overflowing tabs.
      </div>

      <div style={panelStyles.row}>
        <button
          type="button"
          onClick={() => controller.togglePinView(viewId)}
          style={isPinned ? unpinBtnStyle : panelStyles.btnPrimary}
        >
          {isPinned ? 'Unpin Current Tab' : 'Pin Current Tab'}
        </button>
        <button type="button" onClick={() => controller.resetLayout()} style={panelStyles.btn}>
          Reset All 8 Tabs
        </button>
      </div>
    </div>
  );
};
