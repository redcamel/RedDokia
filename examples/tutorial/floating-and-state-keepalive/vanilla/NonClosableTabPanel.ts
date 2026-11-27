import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Left panel: tests floating a non-closable tab (`closable: false`) while preserving live input state (Zero-Unmount).
 * [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅(× 버튼 숨김)과 입력 상태 보존(Zero-Unmount)을 테스트합니다.
 */
const NonClosableTabPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>1. Non-Closable Tab</h3>
      <ul>
        <li><code>closable: false</code> — close (×) button stays hidden even when floated</li>
        <li>Edit the text below and float/redock to verify state keep-alive</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <input type="text" data-note value="State survives floating..." placeholder="Type before floating..." />
        <button type="button" data-float></button>
      </div>
    </div>
  `;

  const floatBtn = container.querySelector<HTMLButtonElement>('[data-float]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const floatingGroup = (props.layoutState.floatingGroups ?? []).find(
      (group) => group.views.includes(props.viewId)
    );
    floatBtn.textContent = floatingGroup
      ? 'Re-Dock to Grid'
      : 'Float Non-Closable Tab';
  };

  syncDom(initialProps);

  floatBtn.addEventListener('click', () => {
    const floatingGroup = (currentProps.layoutState.floatingGroups ?? []).find(
      (group) => group.views.includes(currentProps.viewId)
    );
    if (floatingGroup) {
      currentProps.controller.redockFloatingGroup(floatingGroup.id);
    } else {
      currentProps.controller.floatView(currentProps.viewId);
    }
  });

  return {
    update: syncDom,
  };
};

export default NonClosableTabPanel;
