import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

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
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Floating Window Controls</strong>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-float-view>
          floatView('stateful-canvas')
        </button>
        <button type="button" class="rd-panel-btn" data-float-group>
          floatGroup('right')
        </button>
      </div>
      <div data-list></div>
    </div>
  `;

  const floatViewBtn = container.querySelector<HTMLButtonElement>('[data-float-view]')!;
  const floatGroupBtn = container.querySelector<HTMLButtonElement>('[data-float-group]')!;
  const listEl = container.querySelector<HTMLElement>('[data-list]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const fgs = props.layoutState.floatingGroups ?? [];
    if (fgs.length === 0) {
      listEl.innerHTML = `<div class="rd-panel-body">No active floating windows. Click a button above or <code class="rd-panel-inline-code">Alt + Drag</code> a tab!</div>`;
      return;
    }
    listEl.innerHTML = fgs
      .map(
        fg => `
        <div class="rd-panel-mono-card" style="margin-bottom:8px;">
          <div><strong>${fg.id}</strong> · [${fg.views.join(', ')}]</div>
          <div class="rd-panel-row" style="margin-top:8px;">
            <button type="button" class="rd-panel-btn" data-collapse="${fg.id}">${fg.collapsed ? 'Expand' : 'Roll-up'}</button>
            <button type="button" class="rd-panel-btn" data-redock="${fg.id}">Redock</button>
          </div>
        </div>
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
    currentProps.controller.floatGroup('right', {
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
