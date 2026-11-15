import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM stateful counter and text input panel demonstrating zero-unmount keep-alive across floating tear-offs.
 * [KO] 플로팅 창 분리 및 재도킹 간 DOM 엘리먼트와 입력 상태가 언마운트 없이 유지되는 순수 DOM 패널입니다.
 */
const StatefulCounterPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;
  let count = 1;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 13 · Zero-Unmount &amp; Floating Tear-Off</div>
      <div class="rd-panel-mono-card" data-status></div>
      <input
        type="text"
        value="Draft shader parameters..."
        placeholder="Type anything here before floating..."
        style="padding:8px 12px;border-radius:8px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-text-main);font-size:13px;outline:none;"
      />
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-inc>Increment (+1)</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-float></button>
      </div>
      <div class="rd-panel-body">
        Tip: Hold <code class="rd-panel-inline-code">Alt</code> while dragging any tab to tear it off into a floating window!
      </div>
    </div>
  `;

  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;
  const incBtn = container.querySelector<HTMLButtonElement>('[data-inc]')!;
  const floatBtn = container.querySelector<HTMLButtonElement>('[data-float]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const fg = (props.layoutState.floatingGroups ?? []).find(g =>
      g.views.includes(props.viewId)
    );
    statusEl.innerHTML = `Counter: <strong>${count}</strong> · Host Group: <strong>${fg ? `${fg.id} (Floating)` : props.groupId}</strong>`;
    floatBtn.textContent = fg
      ? 'Re-Dock to Grid (redockFloatingGroup)'
      : 'Float This Tab (floatView)';
  };

  syncDom(initialProps);

  incBtn.addEventListener('click', () => {
    count += 1;
    syncDom(currentProps);
  });

  floatBtn.addEventListener('click', () => {
    const fg = (currentProps.layoutState.floatingGroups ?? []).find(g =>
      g.views.includes(currentProps.viewId)
    );
    if (fg) {
      currentProps.controller.redockFloatingGroup(fg.id);
    } else {
      currentProps.controller.floatView(currentProps.viewId, {
        left: 60,
        top: 48,
        width: 360,
        height: 250,
      });
    }
  });

  return {
    update: syncDom,
  };
};

export default StatefulCounterPanel;
