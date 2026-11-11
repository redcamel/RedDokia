import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
] as const;

const TELEMETRY_PILL_CSS =
  'display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;font-family:var(--rd-font-mono);background:var(--rd-group-header-bg);border:1px solid var(--rd-border);font-variant-numeric:tabular-nums;color:var(--rd-accent-teal);';

const BTN_IDLE_CSS =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-variant-numeric:tabular-nums;';

const BTN_ACTIVE_CSS =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-accent);color:var(--rd-text-on-accent, #ffffff);border:1px solid var(--rd-accent);font-family:var(--rd-font-mono);font-variant-numeric:tabular-nums;';

/**
 * [EN] Pure DOM panel mount handler for the Custom Tab Service panel.
 * [KO] 커스텀 탭 서비스 텔레메트리 패널을 위한 순수 DOM 마운트 핸들러입니다.
 */
const CustomTabServicePanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span style="${TELEMETRY_PILL_CSS}" data-telemetry></span>
      </div>
      <div class="rd-panel-body">
        Each tab header is customized via renderTab({ viewSpec, isActive, defaultTab }), injecting a live health dot, latency pill, and active gradient underline. Click below to mutate viewSpec.params in real time:
      </div>
      <div class="rd-panel-row" data-presets></div>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const telemetryEl = container.querySelector<HTMLElement>('[data-telemetry]')!;
  const presetsWrap = container.querySelector<HTMLElement>('[data-presets]')!;

  const buttons = new Map<string, HTMLButtonElement>();
  for (const item of PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = item.label;
    btn.addEventListener('click', () => {
      // [EN] Update `viewSpec.params` in real time to re-render the custom tab header
      // [KO] `viewSpec.params`를 실시간으로 변경하여 커스텀 탭 헤더 갱신
      currentProps.controller.updateView(currentProps.viewId, {
        params: { status: item.status, latency: item.latency },
      });
    });
    buttons.set(item.status, btn);
    presetsWrap.appendChild(btn);
  }

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const status = String(props.viewSpec?.params?.status || 'healthy');
    const latency = String(props.viewSpec?.params?.latency || '10ms');
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    telemetryEl.textContent = `${status.toUpperCase()} · ${latency}`;

    for (const [key, btn] of buttons.entries()) {
      btn.setAttribute('style', key === status ? BTN_ACTIVE_CSS : BTN_IDLE_CSS);
    }
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default CustomTabServicePanel;
