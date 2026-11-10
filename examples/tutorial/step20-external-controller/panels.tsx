import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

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
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 999,
            border: `1px solid ${isFocusedGroup ? 'var(--rd-accent)' : 'var(--rd-border)'}`,
            color: isFocusedGroup ? 'var(--rd-accent)' : 'var(--rd-text-muted)',
            fontFamily: 'var(--rd-font-mono)',
            fontSize: 11,
            fontWeight: 600
          }}
        >
          {isFocusedGroup ? 'ACTIVE GROUP' : 'IDLE GROUP'}
        </span>
      </div>

      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 12,
          color: 'var(--rd-text-muted)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }}
      >
        <div>groupId: {groupId ?? 'floating'}</div>
        <div>viewport: {Math.round(width)} × {Math.round(height)} px</div>
        <div>zenMode: {isZenMaximized ? 'MAXIMIZED' : 'SPLIT GRID'}</div>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
        Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
      </div>
    </div>
  );
};
