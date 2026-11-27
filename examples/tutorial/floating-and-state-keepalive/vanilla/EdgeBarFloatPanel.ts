import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Right EdgeBar panel: tests single-tab & multi-tab EdgeBar floating (flat header, no close ×, Dock Back to EdgeBar).
 * [KO] 우측 에지바 패널: 단일·멀티 탭 에지바 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹)을 테스트합니다.
 */
const EdgeBarFloatPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>3. <span data-title></span></h3>
      <ul>
        <li>Floats with a flat tool-window header (single) and no close (×) button</li>
        <li><code>isFloating</code>: <strong data-floating>false</strong> · <code>isPopout</code>: <strong data-popout>false</strong></li>
        <li>Cannot be dropped into main content panels — returns to its EdgeBar</li>
      </ul>
      <div data-actions style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-float-target></button>
        <button type="button" data-float-group>Float EdgeBar Group</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const floatingEl = container.querySelector<HTMLElement>('[data-floating]')!;
  const popoutEl = container.querySelector<HTMLElement>('[data-popout]')!;
  const actionsEl = container.querySelector<HTMLElement>('[data-actions]')!;
  const btn = container.querySelector<HTMLButtonElement>('[data-float-target]')!;
  const groupBtn = container.querySelector<HTMLButtonElement>('[data-float-group]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    floatingEl.textContent = String(Boolean(props.isFloating));
    popoutEl.textContent = String(Boolean(props.isPopout));
    actionsEl.style.display = props.isPopout ? 'none' : 'flex';
    btn.textContent = props.isFloating
      ? 'Dock Back to EdgeBar'
      : 'Float EdgeBar Tab';
    groupBtn.style.display = props.isFloating ? 'none' : '';
  };

  syncDom(initialProps);

  btn.addEventListener('click', () => {
    if (currentProps.isFloating && currentProps.groupId) {
      currentProps.controller.redockFloatingGroup(currentProps.groupId);
    } else {
      currentProps.controller.floatView(currentProps.viewId);
    }
  });

  groupBtn.addEventListener('click', () => {
    currentProps.controller.floatGroup('rightTopEdgeBar');
  });

  return {
    update: syncDom,
  };
};

export default EdgeBarFloatPanel;
