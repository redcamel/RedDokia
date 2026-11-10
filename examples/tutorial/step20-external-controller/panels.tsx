import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import { panelStyles } from '../panelStyles';

const pillActiveGroupStyle: React.CSSProperties = {
  ...panelStyles.pill,
  border: '1px solid var(--rd-accent)',
  color: 'var(--rd-accent)'
};

const pillIdleGroupStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-text-muted)'
};

const readoutCardStyle: React.CSSProperties = {
  ...panelStyles.monoCard,
  color: 'var(--rd-text-muted)',
  display: 'flex',
  flexDirection: 'column',
  gap: 4
};

const valueTextStyle: React.CSSProperties = {
  color: 'var(--rd-text-main)'
};

const zenValueStyle: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
  fontWeight: 600
};

export const ExternalControlledPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  width,
  height,
  layoutState
}) => {
  const isFocusedGroup = groupId !== null && layoutState.activeGroupId === groupId;
  const isZenMaximized = groupId !== null && layoutState.maximizedGroupId === groupId;

  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={isFocusedGroup ? pillActiveGroupStyle : pillIdleGroupStyle}>
          {isFocusedGroup ? 'ACTIVE GROUP' : 'IDLE GROUP'}
        </span>
      </div>

      <div style={readoutCardStyle}>
        <div>
          groupId: <span style={valueTextStyle}>{groupId ?? 'floating'}</span>
        </div>
        <div>
          viewport: <span style={valueTextStyle}>{Math.round(width)} × {Math.round(height)} px</span>
        </div>
        <div>
          zenMode: <span style={zenValueStyle}>{isZenMaximized ? 'MAXIMIZED' : 'SPLIT GRID'}</span>
        </div>
      </div>

      <div style={panelStyles.body}>
        Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
      </div>
    </div>
  );
};
