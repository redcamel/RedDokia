import type { RedDokiaViewRenderProps } from 'reddokia';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
];

/**
 * [EN] Service telemetry panel that mutates `viewSpec.params` to update the custom tab header in real time.
 * [KO] `controller.updateView`로 `viewSpec.params`를 변경하여 커스텀 탭 헤더를 실시간으로 갱신하는 패널입니다.
 */
export default function ServiceTabPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const status = (viewSpec?.params?.status as string) || 'healthy';
  const latency = (viewSpec?.params?.latency as string) || '10ms';

  return (
    <div style={{ padding: 20 }}>
      <h3>
        {viewSpec?.title ?? viewId} ({status.toUpperCase()} · {latency})
      </h3>
      <ul>
        <li>
          <code>renderTab</code> — Wraps <code>defaultTab</code> with a live status dot and latency badge
        </li>
        <li>
          <code>renderGroupHeaderActions</code> — Adds the <code>+ New Tab</code> button to each group header
        </li>
        <li>
          <code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong>
        </li>
      </ul>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {PRESETS.map((item) => (
          <button
            key={item.status}
            type="button"
            onClick={() =>
              controller.updateView(viewId, {
                params: { status: item.status, latency: item.latency },
              })
            }
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
