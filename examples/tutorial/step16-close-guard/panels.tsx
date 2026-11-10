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

const btnBaseStyle: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer'
};

export const CloseGuardPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isDirty = Boolean(viewSpec?.dirty);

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
            fontSize: 12,
            fontWeight: 600,
            fontFamily: 'var(--rd-font-mono)',
            border: '1px solid var(--rd-border)',
            color: isDirty ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
          }}
        >
          {isDirty ? 'dirty: true (Protected)' : 'dirty: false (Immediate Close)'}
        </span>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        Click the tab close button (● / ×) or press middle-click. Unsaved tabs intercept closure via an async Promise&lt;boolean&gt; guard in onBeforeCloseView.
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
          style={{
            ...btnBaseStyle,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-group-header-bg)',
            color: 'var(--rd-text-main)'
          }}
        >
          Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
        </button>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
          style={{
            ...btnBaseStyle,
            border: '1px solid var(--rd-accent)',
            background: 'var(--rd-accent)',
            color: '#ffffff'
          }}
        >
          Attempt Close Tab
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={{
            ...btnBaseStyle,
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-panel-bg)',
            color: 'var(--rd-text-muted)'
          }}
        >
          Reopen All
        </button>
      </div>
    </div>
  );
};
