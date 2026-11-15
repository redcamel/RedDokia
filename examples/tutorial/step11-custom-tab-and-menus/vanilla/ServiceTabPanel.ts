import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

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
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span class="rd-panel-badge rd-panel-pill rd-panel-badge--teal" data-pill></span>
      </div>

      <ul class="rd-panel-list">
        <li><code class="rd-panel-inline-code">renderTab</code> — Wraps <code class="rd-panel-inline-code">defaultTab</code> with a live status dot and latency badge</li>
        <li><code class="rd-panel-inline-code">renderGroupHeaderActions</code> &amp; <code class="rd-panel-inline-code">onDuplicateView</code> — Adds <strong>+ New Tab</strong> and single-tab split cloning to group headers</li>
        <li><code class="rd-panel-inline-code">getTabContextMenuItems</code> — Right-click any tab to run <strong>"Toggle [VERIFIED] Tag"</strong></li>
      </ul>

      <div class="rd-panel-row">
        ${PRESETS.map(
          (item) => `
          <button
            type="button"
            class="rd-panel-btn rd-panel-btn--mono"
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
  const pillEl = container.querySelector('[data-pill]')!;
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

    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    pillEl.textContent = `${status.toUpperCase()} · ${latency}`;

    for (const btn of Array.from(buttons)) {
      const btnStatus = btn.getAttribute('data-status');
      btn.className = `rd-panel-btn rd-panel-btn--mono ${
        btnStatus === status ? 'rd-panel-btn--primary' : ''
      }`;
    }
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default ServiceTabPanel;
