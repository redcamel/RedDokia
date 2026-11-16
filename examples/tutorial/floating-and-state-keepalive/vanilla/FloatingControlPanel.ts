import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM control deck panel for floating windows (`floatView`, `floatGroup`, `toggleFloatingCollapse`, `redockFloatingGroup`).
 * [KO] 플로팅 윈도우 분리, 접기, 재도킹을 제어하는 순수 DOM 패널입니다.
 */
const FloatingControlPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Floating Control</h3>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-float-view>floatView('stateful-canvas')</button>
        <button type="button" data-float-group>floatGroup('rightTopEdgeBar')</button>
      </div>
      <ul data-list></ul>
    </div>
  `;

  const floatViewBtn = container.querySelector<HTMLButtonElement>('[data-float-view]')!;
  const floatGroupBtn = container.querySelector<HTMLButtonElement>('[data-float-group]')!;
  const listEl = container.querySelector<HTMLElement>('[data-list]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const fgs = props.layoutState.floatingGroups ?? [];
    if (fgs.length === 0) {
      listEl.innerHTML = `<li>No active floating windows — click a button above or <code>Alt + Drag</code> a tab</li>`;
      return;
    }
    listEl.innerHTML = fgs
      .map(
        fg => `
        <li>
          <strong>${fg.id}</strong> · [${fg.views.join(', ')}]
          <button type="button" data-collapse="${fg.id}">${fg.collapsed ? 'Expand' : 'Roll-up'}</button>
          <button type="button" data-redock="${fg.id}">Redock</button>
        </li>
      `
      )
      .join('');
  };

  syncDom(initialProps);

  floatViewBtn.addEventListener('click', () => {
    currentProps.controller.floatView('stateful-canvas', {
      left: 60,
      top: 48,
      width: 360,
      height: 250,
    });
  });

  floatGroupBtn.addEventListener('click', () => {
    currentProps.controller.floatGroup('rightTopEdgeBar', {
      left: 110,
      top: 80,
      width: 320,
      height: 220,
    });
  });

  listEl.addEventListener('click', e => {
    const target = e.target as HTMLElement;
    const collapseId = target.getAttribute('data-collapse');
    if (collapseId) {
      currentProps.controller.toggleFloatingCollapse(collapseId);
    }
    const redockId = target.getAttribute('data-redock');
    if (redockId) {
      currentProps.controller.redockFloatingGroup(redockId);
    }
  });

  return {
    update: syncDom,
  };
};

export default FloatingControlPanel;
