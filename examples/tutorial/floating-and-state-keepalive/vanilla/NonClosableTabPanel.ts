import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Left panel: tests floating a non-closable tab (`closable: false`) where close (×) buttons stay hidden.
 * [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅 시 닫기(×) 버튼이 숨겨지는 동작을 테스트합니다.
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
        <li><code>isFloating</code>: <strong data-floating>false</strong> · <code>isPopout</code>: <strong data-popout>false</strong></li>
        <li>Drag the tab back into the grid or click Re-Dock below</li>
      </ul>
      <button type="button" data-float></button>
    </div>
  `;

  const floatingEl = container.querySelector<HTMLElement>('[data-floating]')!;
  const popoutEl = container.querySelector<HTMLElement>('[data-popout]')!;
  const floatBtn = container.querySelector<HTMLButtonElement>('[data-float]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    floatingEl.textContent = String(Boolean(props.isFloating));
    popoutEl.textContent = String(Boolean(props.isPopout));
    floatBtn.style.display = props.isPopout ? 'none' : '';
    floatBtn.textContent = props.isFloating
      ? 'Re-Dock to Grid'
      : 'Float Non-Closable Tab';
  };

  syncDom(initialProps);

  floatBtn.addEventListener('click', () => {
    if (currentProps.isFloating && currentProps.groupId) {
      currentProps.controller.redockFloatingGroup(currentProps.groupId);
    } else {
      currentProps.controller.floatView(currentProps.viewId);
    }
  });

  return {
    update: syncDom,
  };
};

export default NonClosableTabPanel;
