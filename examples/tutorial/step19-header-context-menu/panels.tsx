import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HeaderContextMenuPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  controller
}) => {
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
        <span style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
          {groupId ?? 'floating'}
        </span>
      </div>

      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontSize: 12.5,
          color: 'var(--rd-text-muted)',
          lineHeight: 1.6
        }}
      >
        <div>1. Click <strong>+ New Tab</strong> in any group header (<code>renderGroupHeaderActions</code>).</div>
        <div>2. Right-click any tab to run <strong>[VERIFIED] Tag</strong> or <strong>Duplicate Right</strong> (<code>getTabContextMenuItems</code>).</div>
        <div>3. Click the Split icon on a single-tab group like <code>hcm-right</code> to trigger <code>onDuplicateView</code>.</div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
          style={{
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-group-header-bg)',
            color: 'var(--rd-text-main)',
            fontSize: 12,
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
