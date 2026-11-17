import { RedDokiaIcons, type RedDokiaViewRenderProps } from 'reddokia';

const PRESETS = [
  {
    label: 'Healthy (9ms)',
    status: 'healthy',
    latency: '9ms',
    icon: RedDokiaIcons.CheckCircle2,
  },
  {
    label: 'Warning (96ms)',
    status: 'warning',
    latency: '96ms',
    icon: RedDokiaIcons.AlertCircle,
  },
  {
    label: 'Critical (340ms)',
    status: 'critical',
    latency: '340ms',
    icon: RedDokiaIcons.Flame,
  },
];

/**
 * [EN] Service telemetry panel that mutates `viewSpec` via `controller.updateView` in real time.
 * [KO] `controller.updateView`로 탭 아이콘과 `viewSpec.params`를 실시간으로 갱신하는 패널입니다.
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
          <code>renderGroupHeaderActions</code> — Adds the <code>+ New Tab</code> button to each group header
        </li>
        <li>
          <code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong>
        </li>
        <li>
          <code>onDuplicateView</code> — Splits a single-tab group by cloning the active service tab
        </li>
      </ul>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {PRESETS.map((item) => (
          <button
            key={item.status}
            type="button"
            onClick={() =>
              controller.updateView(viewId, {
                icon: item.icon,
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
