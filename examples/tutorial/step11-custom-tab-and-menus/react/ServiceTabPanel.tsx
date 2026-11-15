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

      <ul className="rd-panel-list">
        <li>
          <code className="rd-panel-inline-code">renderTab</code> — Wraps{' '}
          <code className="rd-panel-inline-code">defaultTab</code> with a live
          status dot and latency badge
        </li>
        <li>
          <code className="rd-panel-inline-code">
            renderGroupHeaderActions
          </code>{' '}
          &amp; <code className="rd-panel-inline-code">onDuplicateView</code> —
          Adds <strong>+ New Tab</strong> and single-tab split cloning to group
          headers
        </li>
        <li>
          <code className="rd-panel-inline-code">getTabContextMenuItems</code> —
          Right-click any tab to run{' '}
          <strong>&ldquo;Toggle [VERIFIED] Tag&rdquo;</strong>
        </li>
      </ul>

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
