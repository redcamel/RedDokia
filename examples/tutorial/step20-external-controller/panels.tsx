import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const pillActiveGroupStyle: React.CSSProperties = {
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
  border: '1px solid var(--rd-accent)',
  color: 'var(--rd-accent)'
};

const pillIdleGroupStyle: React.CSSProperties = {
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
  color: 'var(--rd-text-muted)'
};

const readoutCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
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

      <div className="rd-panel-body">
        Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
      </div>
    </div>
  );
};
