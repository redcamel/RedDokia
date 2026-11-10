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
            border: `1px solid ${isFocusedGroup ? 'var(--rd-accent)' : 'var(--rd-border)'}`,
            color: isFocusedGroup ? 'var(--rd-accent)' : 'var(--rd-text-muted)',
            fontFamily: 'var(--rd-font-mono)',
            fontSize: 12,
            fontWeight: 600
          }}
        >
          {isFocusedGroup ? 'ACTIVE GROUP' : 'IDLE GROUP'}
        </span>
      </div>

      <div
        style={{
          padding: '14px 16px',
          borderRadius: 10,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontFamily: 'var(--rd-font-mono)',
          fontVariantNumeric: 'tabular-nums',
          fontSize: 13,
          lineHeight: 1.65,
          color: 'var(--rd-text-muted)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }}
      >
        <div>
          groupId: <span style={{ color: 'var(--rd-text-main)' }}>{groupId ?? 'floating'}</span>
        </div>
        <div>
          viewport: <span style={{ color: 'var(--rd-text-main)' }}>{Math.round(width)} × {Math.round(height)} px</span>
        </div>
        <div>
          zenMode: <span style={{ color: 'var(--rd-accent-teal)', fontWeight: 600 }}>{isZenMaximized ? 'MAXIMIZED' : 'SPLIT GRID'}</span>
        </div>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
      </div>
    </div>
  );
};
