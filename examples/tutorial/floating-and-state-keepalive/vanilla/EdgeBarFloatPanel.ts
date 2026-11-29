import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Right EdgeBar panel: tests single tool-window EdgeBar floating and Zero-Unmount counter state preservation.
 * [KO] 우측 에지바 패널: 단일 도구 창 에지바 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
 */
const EdgeBarFloatPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;
  let count = 0;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px" data-title></h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        EdgeBar tool window (currently <code data-mode>docked</code>) that floats with a flat header, no close (×) button, and docks back into its EdgeBar.
      </p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
        <button type="button" data-counter>Counter: 0 (+1)</button>
        <button type="button" data-float-target></button>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Increment the counter, then float with <code>Alt + Drag</code> or right-click the tab → <code>Pop-out</code> (<code>popoutFavicon</code>); EdgeBar panels return to their EdgeBar instead of main content groups.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const modeEl = container.querySelector<HTMLElement>('[data-mode]')!;
  const counterBtn = container.querySelector<HTMLButtonElement>('[data-counter]')!;
  const btn = container.querySelector<HTMLButtonElement>('[data-float-target]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    modeEl.textContent = props.isPopout
      ? 'pop-out'
      : props.isFloating
        ? 'floating'
        : 'docked';
    btn.style.display = props.isPopout ? 'none' : '';
    btn.textContent = props.isFloating
      ? 'Dock Back to EdgeBar'
      : 'Float EdgeBar Panel';
  };

  syncDom(initialProps);

  counterBtn.addEventListener('click', () => {
    count += 1;
    counterBtn.textContent = `Counter: ${count} (+1)`;
  });

  btn.addEventListener('click', () => {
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

export default EdgeBarFloatPanel;
