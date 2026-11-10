import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import { panelStyles } from '../panelStyles';

const groupPillStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const guideCardStyle: React.CSSProperties = {
  ...panelStyles.card,
  ...panelStyles.body,
  display: 'flex',
  flexDirection: 'column',
  gap: 6
};

const strongTextStyle: React.CSSProperties = {
  color: 'var(--rd-text-main)'
};

export const HeaderContextMenuPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  controller
}) => {
  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={groupPillStyle}>{groupId ?? 'floating'}</span>
      </div>

      <div style={guideCardStyle}>
        <div>
          1. Click <strong style={strongTextStyle}>+ New Tab</strong> in any group header (
          <code style={panelStyles.inlineCode}>renderGroupHeaderActions</code>).
        </div>
        <div>
          2. Right-click any tab to run <strong style={strongTextStyle}>[VERIFIED] Tag</strong> or{' '}
          <strong style={strongTextStyle}>Duplicate Right</strong> (
          <code style={panelStyles.inlineCode}>getTabContextMenuItems</code>).
        </div>
        <div>
          3. Click the Split icon on a single-tab group like{' '}
          <code style={panelStyles.inlineCode}>hcm-right</code> to trigger{' '}
          <code style={panelStyles.inlineCode}>onDuplicateView</code>.
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
          style={panelStyles.btnMono}
        >
          Split Current Group Right
        </button>
      </div>
    </div>
  );
};
