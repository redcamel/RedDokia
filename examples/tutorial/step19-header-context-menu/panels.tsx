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

const codeTagStyle: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  color: 'var(--rd-text-main)'
};

export const HeaderContextMenuPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  controller
}) => {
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
          {groupId ?? 'floating'}
        </span>
      </div>

      <div
        style={{
          padding: '14px 16px',
          borderRadius: 10,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontSize: 14,
          color: 'var(--rd-text-muted)',
          lineHeight: 1.6,
          display: 'flex',
          flexDirection: 'column',
          gap: 6
        }}
      >
        <div>
          1. Click <strong style={{ color: 'var(--rd-text-main)' }}>+ New Tab</strong> in any group header (
          <code style={codeTagStyle}>renderGroupHeaderActions</code>).
        </div>
        <div>
          2. Right-click any tab to run <strong style={{ color: 'var(--rd-text-main)' }}>[VERIFIED] Tag</strong> or{' '}
          <strong style={{ color: 'var(--rd-text-main)' }}>Duplicate Right</strong> (
          <code style={codeTagStyle}>getTabContextMenuItems</code>).
        </div>
        <div>
          3. Click the Split icon on a single-tab group like <code style={codeTagStyle}>hcm-right</code> to trigger{' '}
          <code style={codeTagStyle}>onDuplicateView</code>.
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
          style={{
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
          }}
        >
          Split Current Group Right
        </button>
      </div>
    </div>
  );
};
