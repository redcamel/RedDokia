import {
  RedDokiaIcons,
  type RedDokiaViewMountHandler,
  type RedDokiaViewRenderProps,
} from 'reddokia';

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
 * [EN] Pure DOM panel mount handler that mutates `viewSpec` via `controller.updateView` in real time.
 * [KO] `controller.updateView`로 탭 아이콘과 `viewSpec.params`를 실시간 갱신하는 순수 DOM 마운트 핸들러입니다.
 */
const ServiceTabPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li><code>renderGroupHeaderActions</code> — Adds the <code>+ New Tab</code> button to each group header</li>
        <li><code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong></li>
        <li><code>onDuplicateView</code> — Splits a single-tab group by cloning the active service tab</li>
      </ul>

      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        ${PRESETS.map(
          (item) => `
          <button
            type="button"
            data-status="${item.status}"
            data-latency="${item.latency}"
            data-icon="${item.icon}"
          >
            ${item.label}
          </button>
        `
        ).join('')}
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const buttons = container.querySelectorAll<HTMLButtonElement>('[data-status]');

  for (const btn of Array.from(buttons)) {
    const statusVal = btn.getAttribute('data-status')!;
    const latencyVal = btn.getAttribute('data-latency')!;
    const iconVal = btn.getAttribute('data-icon')!;
    btn.addEventListener('click', () => {
      currentProps.controller.updateView(currentProps.viewId, {
        icon: iconVal,
        params: { status: statusVal, latency: latencyVal },
      });
    });
  }

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const status = String(p.viewSpec?.params?.status ?? 'healthy');
    const latency = String(p.viewSpec?.params?.latency ?? '10ms');

    titleEl.textContent = `${p.viewSpec?.title ?? p.viewId} (${status.toUpperCase()} · ${latency})`;
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default ServiceTabPanel;
