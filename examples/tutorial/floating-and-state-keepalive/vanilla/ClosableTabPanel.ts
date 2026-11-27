import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Center panel: tests floating a standard closable tab where tab & window close (×) buttons stay available.
 * [KO] 중앙 패널: 닫기 가능한 일반 탭의 플로팅(탭·창 × 버튼 표시)을 테스트합니다.
 */
const ClosableTabPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>2. Closable Tab</h3>
      <ul>
        <li>Default <code>closable: true</code> — shows tab &amp; window close (×) buttons when floated</li>
        <li>Hold <code>Alt + Drag</code> on any tab or click below to float</li>
      </ul>
      <button type="button" data-float-self></button>
    </div>
  `;

  const floatSelfBtn = container.querySelector<HTMLButtonElement>('[data-float-self]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const selfFloating = (props.layoutState.floatingGroups ?? []).find((fg) =>
      fg.views.includes(props.viewId)
    );
    floatSelfBtn.textContent = selfFloating
      ? 'Re-Dock to Grid'
      : 'Float Closable Tab';
  };

  syncDom(initialProps);

  floatSelfBtn.addEventListener('click', () => {
    const selfFloating = (currentProps.layoutState.floatingGroups ?? []).find(
      (fg) => fg.views.includes(currentProps.viewId)
    );
    if (selfFloating) {
      currentProps.controller.redockFloatingGroup(selfFloating.id);
    } else {
      currentProps.controller.floatView(currentProps.viewId);
    }
  });

  return {
    update: syncDom,
  };
};

export default ClosableTabPanel;
