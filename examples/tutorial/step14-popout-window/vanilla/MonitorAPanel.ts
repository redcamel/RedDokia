import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM stateful Monitor A panel proving state preservation across OS window portals.
 * [KO] OS 윈도우 포털 이동 간에도 내부 상태가 유지됨을 증명하는 순수 DOM Monitor A 패널입니다.
 */
const MonitorAPanel: RedDokiaViewMountHandler = container => {
  let count = 1;

  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Monitor A · Stateful Counter</strong>
      <div class="rd-panel-mono-card">
        Live Counter: <strong data-count>1</strong>
      </div>
      <button type="button" class="rd-panel-btn" data-inc>
        Increment (+1) — Preserved Across OS Window
      </button>
    </div>
  `;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;
  const incBtn = container.querySelector<HTMLButtonElement>('[data-inc]')!;

  incBtn.addEventListener('click', () => {
    count += 1;
    countEl.textContent = String(count);
  });
};

export default MonitorAPanel;
