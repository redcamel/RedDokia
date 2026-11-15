import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM inspector panel displaying active group focus and navigating back to the left column.
 * [KO] 활성 그룹 포커스 상태를 표시하고 좌측 컬럼으로 이동하는 순수 DOM 인스펙터 패널입니다.
 */
const InspectorPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Inspector Panel</strong>
      <div class="rd-panel-mono-card" data-focus></div>
      <div class="rd-panel-body">
        Use the external <code class="rd-panel-inline-code">&lt;header&gt;</code> toolbar or
        <code class="rd-panel-inline-code">focusAdjacentGroup()</code> to move focus across columns.
      </div>
      <button type="button" class="rd-panel-btn" data-left>← Focus Left Group</button>
    </div>
  `;

  const focusEl = container.querySelector<HTMLElement>('[data-focus]')!;
  const leftBtn = container.querySelector<HTMLButtonElement>('[data-left]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const isActive = props.layoutState.activeGroupId === props.groupId;
    focusEl.innerHTML = `activeGroupId: <strong>${props.layoutState.activeGroupId}</strong><br />focused: <strong>${isActive ? 'YES' : 'NO'}</strong>`;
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
