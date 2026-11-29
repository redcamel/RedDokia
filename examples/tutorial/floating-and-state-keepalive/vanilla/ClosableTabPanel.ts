import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Center panel: tests floating a standard closable tab (`dirty: true`) and Zero-Unmount counter state preservation.
 * [KO] 중앙 패널: 닫기 가능한 일반 탭(`dirty: true`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
 */
const ClosableTabPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;
  let count = 0;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Closable Tab</h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Configured with default <code>closable: true</code>, <code>dirty: true</code>, and <code>eagerMount: true</code>
        (currently <code data-mode>docked</code>). Tab and window close (×) buttons stay available when floated.
      </p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
        <button type="button" data-counter>Counter: 0 (+1)</button>
        <button type="button" data-float></button>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Increment the counter, then hold <code>Alt + Drag</code> on the tab to float or right-click → <code>Pop-out</code> (<code>popoutFavicon</code>) to verify Zero-Unmount state preservation.
      </p>
    </div>
  `;

  const modeEl = container.querySelector<HTMLElement>('[data-mode]')!;
  const counterBtn = container.querySelector<HTMLButtonElement>('[data-counter]')!;
  const floatBtn = container.querySelector<HTMLButtonElement>('[data-float]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    modeEl.textContent = props.isPopout
      ? 'pop-out'
      : props.isFloating
        ? 'floating'
        : 'docked';
    floatBtn.style.display = props.isPopout ? 'none' : '';
    floatBtn.textContent = props.isFloating
      ? 'Re-Dock to Grid'
      : 'Float Closable Tab';
  };

  syncDom(initialProps);

  counterBtn.addEventListener('click', () => {
    count += 1;
    counterBtn.textContent = `Counter: ${count} (+1)`;
  });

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

export default ClosableTabPanel;
