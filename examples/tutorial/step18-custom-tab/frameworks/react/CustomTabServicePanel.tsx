import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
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
  color: 'var(--rd-accent-teal)',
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
  fontVariantNumeric: 'tabular-nums',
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
  fontVariantNumeric: 'tabular-nums',
};

/**
 * [EN] Service telemetry panel that mutates `viewSpec.params` to update the custom tab header in real time.
 * [KO] `controller.updateView`로 `viewSpec.params`를 변경하여 커스텀 탭 헤더를 실시간으로 갱신하는 패널입니다.
 */
export default function CustomTabServicePanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const status = (viewSpec?.params?.status as string) || 'healthy';
  const latency = (viewSpec?.params?.latency as string) || '10ms';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        {/*
          [EN] Current telemetry status & latency reflected in the tab header
          [KO] 탭 헤더와 동기화되는 현재 서비스 상태 및 응답 지연시간 표시
        */}
        <span style={telemetryPillStyle}>
          {status.toUpperCase()} · {latency}
        </span>
      </div>

      <div className="rd-panel-body">
        Each tab header is customized via renderTab(&#123; viewSpec, isActive,
        defaultTab &#125;), injecting a live health dot, latency pill, and
        active gradient underline. Click below to mutate viewSpec.params in real
        time:
      </div>

      <div className="rd-panel-row">
        {/*
          [EN] Preset buttons updating `viewSpec.params` via `controller.updateView`
          [KO] `controller.updateView`를 통해 `viewSpec.params`를 즉시 변경하는 프리셋 버튼
        */}
        {PRESETS.map((item) => (
          <button
            key={item.status}
            type="button"
            onClick={() =>
              controller.updateView(viewId, {
                params: { status: item.status, latency: item.latency },
              })
            }
            style={
              status === item.status ? presetBtnActiveStyle : presetBtnIdleStyle
            }
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
