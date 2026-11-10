import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const CloseGuardPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isDirty = Boolean(viewSpec?.dirty);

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
            fontSize: 11,
            fontFamily: 'var(--rd-font-mono)',
            border: '1px solid var(--rd-border)',
            color: isDirty ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
          }}
        >
          {isDirty ? 'dirty: true (Protected)' : 'dirty: false (Immediate Close)'}
        </span>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
        Click the tab close button (● / ×) or press middle-click. Unsaved tabs intercept closure via an async Promise&lt;boolean&gt; guard in onBeforeCloseView.
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
          style={{
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-group-header-bg)',
            color: 'var(--rd-text-main)',
            fontSize: 12,
            cursor: 'pointer'
          }}
        >
          Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
        </button>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
          style={{
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-accent)',
            background: 'var(--rd-accent)',
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Attempt Close Tab
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={{
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-panel-bg)',
            color: 'var(--rd-text-muted)',
            fontSize: 12,
            cursor: 'pointer'
          }}
        >
          Reopen All
        </button>
      </div>
    </div>
  );
};
