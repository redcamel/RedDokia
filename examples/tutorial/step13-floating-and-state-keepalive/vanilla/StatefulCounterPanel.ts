import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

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
    <div style="padding: 20px">
      <h3>Stateful Counter &amp; Input</h3>
      <ul>
        <li>Counter: <strong data-count>1</strong></li>
        <li>Host group: <strong data-group></strong></li>
        <li>Hold <code>Alt</code> while dragging any tab to tear it off into a floating window</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <input
          type="text"
          value="Draft shader parameters..."
          placeholder="Type anything here before floating..."
        />
        <button type="button" data-inc>Increment (+1)</button>
        <button type="button" data-float></button>
      </div>
    </div>
  `;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;
  const groupEl = container.querySelector<HTMLElement>('[data-group]')!;
  const incBtn = container.querySelector<HTMLButtonElement>('[data-inc]')!;
  const floatBtn = container.querySelector<HTMLButtonElement>('[data-float]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const fg = (props.layoutState.floatingGroups ?? []).find(g =>
      g.views.includes(props.viewId)
    );
    countEl.textContent = String(count);
    groupEl.textContent = fg ? `${fg.id} (Floating)` : (props.groupId ?? '');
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
