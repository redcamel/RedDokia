import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' }
];

export const CustomTabServicePanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const status = (viewSpec?.params?.status as string) || 'healthy';
  const latency = (viewSpec?.params?.latency as string) || '10ms';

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
        <span style={{ fontSize: 11.5, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
          {status.toUpperCase()} · {latency}
        </span>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
        Each tab header is customized via renderTab(&#123; viewSpec, isActive, defaultTab &#125;), injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {PRESETS.map(item => (
          <button
            key={item.status}
            type="button"
            onClick={() =>
              controller.updateView(viewId, {
                params: { status: item.status, latency: item.latency }
              })
            }
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              border: '1px solid var(--rd-border)',
              background: status === item.status ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)',
              color: status === item.status ? '#ffffff' : 'var(--rd-text-main)',
              fontSize: 12,
              fontFamily: 'var(--rd-font-mono)',
              cursor: 'pointer'
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
