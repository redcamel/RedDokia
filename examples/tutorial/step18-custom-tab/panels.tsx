import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' }
];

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

export const CustomTabServicePanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const status = (viewSpec?.params?.status as string) || 'healthy';
  const latency = (viewSpec?.params?.latency as string) || '10ms';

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
            fontVariantNumeric: 'tabular-nums',
            color: 'var(--rd-accent-teal)'
          }}
        >
          {status.toUpperCase()} · {latency}
        </span>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        Each tab header is customized via renderTab(&#123; viewSpec, isActive, defaultTab &#125;), injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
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
              minHeight: 34,
              padding: '8px 14px',
              borderRadius: 8,
              border: `1px solid ${status === item.status ? 'var(--rd-accent)' : 'var(--rd-border)'}`,
              background: status === item.status ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)',
              color: status === item.status ? '#ffffff' : 'var(--rd-text-main)',
              fontSize: 13,
              fontWeight: 600,
              fontFamily: 'var(--rd-font-mono)',
              fontVariantNumeric: 'tabular-nums',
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
