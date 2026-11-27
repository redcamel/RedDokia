var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Pure DOM stateful Monitor A panel proving state preservation across OS window portals.
 * [KO] OS 윈도우 포털 이동 간에도 내부 상태가 유지됨을 증명하는 순수 DOM Monitor A 패널입니다.
 */
const MonitorAPanel: RedDokiaViewMountHandler = container => {
  let count = 1;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Monitor A</h3>
      <ul>
        <li>Live counter: <strong data-count>1</strong></li>
        <li>State stays intact when popped out via <code>popoutView()</code> and docked back</li>
      </ul>
      <button type="button" data-inc>Increment (+1) — Preserved Across OS Window</button>
    </div>
  \`;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;
  const incBtn = container.querySelector<HTMLButtonElement>('[data-inc]')!;

  incBtn.addEventListener('click', () => {
    count += 1;
    countEl.textContent = String(count);
  });
};

export default MonitorAPanel;
`;export{e as default};