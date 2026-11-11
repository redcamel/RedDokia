import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const BTN_STYLE =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);text-align:left;';

/**
 * [EN] Pure DOM panel mount handler for Monitor A ('pop-monitor-a') with persistent counter state.
 * [KO] 카운터 상태를 유지하는 Monitor A('pop-monitor-a') 순수 DOM 마운트 핸들러입니다.
 */
const PopMonitorAPanel: RedDokiaViewMountHandler = container => {
  // [EN] Counter state preserved across OS window portal transitions
  // [KO] OS 윈도우 포털 이동 간에도 유지되는 카운터 상태
  let count = 1;

  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Monitor A · Stateful Counter</strong>
      <div class="rd-panel-mono-card">Live Counter: <strong data-count>${count}</strong></div>
      <button type="button" style="${BTN_STYLE}" data-inc>
        Increment (+1) — Preserved Across OS Window Portal
      </button>
    </div>
  `;

  const countEl = container.querySelector('[data-count]')!;
  container.querySelector('[data-inc]')!.addEventListener('click', () => {
    count += 1;
    countEl.textContent = String(count);
  });
};

export default PopMonitorAPanel;
