import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' }
];

const telemetryPillStyle: React.CSSProperties = {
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
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)'
};

const presetBtnIdleStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  borderColor: 'var(--rd-border)',
  fontVariantNumeric: 'tabular-nums'
};

const presetBtnActiveStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums'
};

export const CustomTabServicePanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const status = (viewSpec?.params?.status as string) || 'healthy';
  const latency = (viewSpec?.params?.latency as string) || '10ms';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={telemetryPillStyle}>
          {status.toUpperCase()} · {latency}
        </span>
      </div>

      <div className="rd-panel-body">
        Each tab header is customized via renderTab(&#123; viewSpec, isActive, defaultTab &#125;), injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
      </div>

      <div className="rd-panel-row">
        {PRESETS.map(item => (
          <button
            key={item.status}
            type="button"
            onClick={() =>
              controller.updateView(viewId, {
                params: { status: item.status, latency: item.latency }
              })
            }
            style={status === item.status ? presetBtnActiveStyle : presetBtnIdleStyle}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
