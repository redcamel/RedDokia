import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Left panel: tests floating a non-closable tab (`closable: false`) and Zero-Unmount counter state preservation.
 * [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
 */
const NonClosableTabPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;
  let count = 0;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Non-Closable Tab</h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Configured with <code>closable: false</code> and <code>eagerMount: true</code>
        (currently <code data-mode>docked</code>). Close (×) buttons stay hidden even when floated or popped out.
      </p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
        <button type="button" data-counter>Counter: 0 (+1)</button>
        <button type="button" data-float></button>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Increment the counter, then float with <code>Alt + Drag</code> or right-click the tab → <code>Pop-out</code> (<code>popoutFavicon</code>) and re-dock — the counter stays intact.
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
      : 'Float Non-Closable Tab';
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

export default NonClosableTabPanel;
