var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM inspector panel displaying active group focus and navigating back to \`contents\`.
 * [KO] 활성 그룹 포커스 상태를 표시하고 중앙 작업 영역(\`contents\`)으로 포커스를 이동하는 순수 DOM 인스펙터 패널입니다.
 */
const InspectorPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li><code>activeGroupId</code>: <strong data-active></strong></li>
        <li>Group focused: <strong data-focused></strong></li>
        <li>Use the external <code>&lt;header&gt;</code> toolbar or the button below to control group focus.</li>
      </ul>
      <button type="button" data-focus-contents>Focus Contents</button>
    </div>
  \`;

  const activeEl = container.querySelector<HTMLElement>('[data-active]')!;
  const focusedEl = container.querySelector<HTMLElement>('[data-focused]')!;
  const focusBtn = container.querySelector<HTMLButtonElement>('[data-focus-contents]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    activeEl.textContent = props.layoutState.activeGroupId;
    focusedEl.textContent =
      props.layoutState.activeGroupId === props.groupId ? 'YES' : 'NO';
  };

  syncDom(initialProps);

  focusBtn.addEventListener('click', () => {
    currentProps.controller.openView('entity-template', {
      targetGroupId: 'contents',
    });
  });

  return {
    update: syncDom,
  };
};

export default InspectorPanel;
`;export{e as default};