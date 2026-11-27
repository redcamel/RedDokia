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
        <li><code>isFloating</code>: <strong data-floating>false</strong> · <code>isPopout</code>: <strong data-popout>false</strong></li>
        <li>Hold <code>Alt + Drag</code> on any tab or click below to float</li>
      </ul>
      <button type="button" data-float-self></button>
    </div>
  `;

  const floatingEl = container.querySelector<HTMLElement>('[data-floating]')!;
  const popoutEl = container.querySelector<HTMLElement>('[data-popout]')!;
  const floatSelfBtn = container.querySelector<HTMLButtonElement>('[data-float-self]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    floatingEl.textContent = String(Boolean(props.isFloating));
    popoutEl.textContent = String(Boolean(props.isPopout));
    floatSelfBtn.style.display = props.isPopout ? 'none' : '';
    floatSelfBtn.textContent = props.isFloating
      ? 'Re-Dock to Grid'
      : 'Float Closable Tab';
  };

  syncDom(initialProps);

  floatSelfBtn.addEventListener('click', () => {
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

export default ClosableTabPanel;
