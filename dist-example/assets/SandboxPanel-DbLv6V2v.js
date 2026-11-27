var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM sandbox panel for testing layout mutations, Undo/Redo, and JSON snapshots.
 * [KO] 그룹 분할이나 탭 이동으로 Undo/Redo 및 JSON 스냅샷을 테스트하는 순수 DOM 샌드박스 패널입니다.
 */
const SandboxPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-group></code>)</h3>
      <ul>
        <li>Drag this tab, resize splitters, or click below to record a layout snapshot in the Undo stack</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-split>Split Vertical</button>
        <button type="button" data-move>Float Tab</button>
      </div>
    </div>
  \`;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const groupEl = container.querySelector<HTMLElement>('[data-group]')!;
  const splitBtn = container.querySelector<HTMLButtonElement>('[data-split]')!;
  const moveBtn = container.querySelector<HTMLButtonElement>('[data-move]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    groupEl.textContent = props.groupId ?? '';
  };

  syncDom(initialProps);

  splitBtn.addEventListener('click', () => {
    if (currentProps.groupId) {
      currentProps.controller.splitGroup(currentProps.groupId, 'vertical');
    }
  });

  moveBtn.addEventListener('click', () => {
    currentProps.controller.floatView(currentProps.viewId);
  });

  return {
    update: syncDom,
  };
};

export default SandboxPanel;
`;export{e as default};