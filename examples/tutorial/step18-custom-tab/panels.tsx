import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import { panelStyles } from '../panelStyles';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' }
];

const telemetryPillStyle: React.CSSProperties = {
  ...panelStyles.pill,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)'
};

const presetBtnIdleStyle: React.CSSProperties = {
  ...panelStyles.btnMono,
  borderColor: 'var(--rd-border)',
  fontVariantNumeric: 'tabular-nums'
};

const presetBtnActiveStyle: React.CSSProperties = {
  ...panelStyles.btnPrimary,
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
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={telemetryPillStyle}>
          {status.toUpperCase()} · {latency}
        </span>
      </div>

      <div style={panelStyles.body}>
        Each tab header is customized via renderTab(&#123; viewSpec, isActive, defaultTab &#125;), injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
      </div>

      <div style={panelStyles.row}>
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
