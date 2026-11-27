import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Right EdgeBar panel: tests floating an EdgeBar tool panel (flat header, no close ×, Dock Back to EdgeBar button).
 * [KO] 우측 에지바 패널: 에지바 탭 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹 버튼)을 테스트합니다.
 */
const EdgeBarFloatPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>3. EdgeBar Panel</h3>
      <ul>
        <li>Floats with a flat tool-window header and no close (×) button</li>
        <li>Cannot be dropped into main content panels — returns to its EdgeBar</li>
      </ul>
      <button type="button" data-float-target></button>
    </div>
  `;

  const btn = container.querySelector<HTMLButtonElement>('[data-float-target]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const selfFloating = (props.layoutState.floatingGroups ?? []).find((fg) =>
      fg.views.includes(props.viewId)
    );
    btn.textContent = selfFloating
      ? 'Dock Back to EdgeBar'
      : 'Float EdgeBar Panel';
  };

  syncDom(initialProps);

  btn.addEventListener('click', () => {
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

export default EdgeBarFloatPanel;
