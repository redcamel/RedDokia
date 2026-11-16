import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
];

/**
 * [EN] Pure DOM panel mount handler that mutates `viewSpec.params` to update the custom tab header in real time.
 * [KO] `controller.updateView`로 `viewSpec.params`를 변경하여 커스텀 탭 헤더를 실시간 갱신하는 순수 DOM 마운트 핸들러입니다.
 */
const ServiceTabPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li><code>renderTab</code> — Renders a live status dot and latency badge on each tab header</li>
        <li><code>renderGroupHeaderActions</code> — Adds the <code>+ New Tab</code> button to each group header</li>
        <li><code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong></li>
      </ul>

      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        ${PRESETS.map(
          (item) => `
          <button
            type="button"
            data-status="${item.status}"
            data-latency="${item.latency}"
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
    btn.addEventListener('click', () => {
      currentProps.controller.updateView(currentProps.viewId, {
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
