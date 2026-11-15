import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span className="rd-panel-badge rd-panel-pill rd-panel-badge--teal">
          {status.toUpperCase()} · {latency}
        </span>
      </div>

      <div className="rd-panel-body">
        Tab headers are customized with renderTab (status dot + latency pill), group headers include a + New Tab button via renderGroupHeaderActions, and right-clicking a tab shows &ldquo;Toggle [VERIFIED] Tag&rdquo; from getTabContextMenuItems.
      </div>

      <div className="rd-panel-row">
        {PRESETS.map((item) => (
          <button
            key={item.status}
            type="button"
            className={`rd-panel-btn rd-panel-btn--mono ${
              status === item.status ? 'rd-panel-btn--primary' : ''
            }`}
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
