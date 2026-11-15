import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM inspector panel displaying active group focus and navigating back to the left column.
 * [KO] 활성 그룹 포커스 상태를 표시하고 좌측 컬럼으로 이동하는 순수 DOM 인스펙터 패널입니다.
 */
const InspectorPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Inspector Panel</h3>
      <ul>
        <li><code>activeGroupId</code>: <strong data-active></strong></li>
        <li>Group focused: <strong data-focused></strong></li>
        <li>Use the external <code>&lt;header&gt;</code> toolbar or <code>focusAdjacentGroup()</code> to move focus across columns</li>
      </ul>
      <button type="button" data-left>← Focus Left Group</button>
    </div>
  `;

  const activeEl = container.querySelector<HTMLElement>('[data-active]')!;
  const focusedEl = container.querySelector<HTMLElement>('[data-focused]')!;
  const leftBtn = container.querySelector<HTMLButtonElement>('[data-left]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    activeEl.textContent = props.layoutState.activeGroupId;
    focusedEl.textContent =
      props.layoutState.activeGroupId === props.groupId ? 'YES' : 'NO';
  };

  syncDom(initialProps);

  leftBtn.addEventListener('click', () => {
    currentProps.controller.focusAdjacentGroup('left');
  });

  return {
    update: syncDom,
  };
};

export default InspectorPanel;
