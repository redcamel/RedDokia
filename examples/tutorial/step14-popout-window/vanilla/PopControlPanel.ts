import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM control deck panel demonstrating OS window popout and dock-back APIs.
 * [KO] OS 윈도우 팝아웃 및 본체 재도킹 API를 시연하는 순수 DOM 컨트롤 패널입니다.
 */
const PopControlPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 14 · Multi-Monitor Popout Window</div>
      <div class="rd-panel-body">
        Detach tabs or groups into native OS browser windows via
        <code class="rd-panel-inline-code">window.open</code> while preserving component state:
      </div>
      <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-pop-view>
        popoutView('monitor-a', { width: 540, height: 380 })
      </button>
      <button type="button" class="rd-panel-btn" data-pop-group>
        popoutGroup('right', { width: 620, height: 420 })
      </button>
      <button type="button" class="rd-panel-btn" data-dock-back>
        dockBackPopoutView('monitor-a')
      </button>
      <div class="rd-panel-mono-card" data-status></div>
    </div>
  `;

  const popViewBtn = container.querySelector<HTMLButtonElement>('[data-pop-view]')!;
  const popGroupBtn = container.querySelector<HTMLButtonElement>('[data-pop-group]')!;
  const dockBackBtn = container.querySelector<HTMLButtonElement>('[data-dock-back]')!;
  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const ids = props.controller.getPopoutViewIds();
    statusEl.textContent = `Popped-out views: [${ids.length > 0 ? ids.join(', ') : 'none'}]`;
  };

  syncDom(initialProps);

  popViewBtn.addEventListener('click', () => {
    currentProps.controller.popoutView('monitor-a', { width: 540, height: 380 });
  });

  popGroupBtn.addEventListener('click', () => {
    currentProps.controller.popoutGroup('right', { width: 620, height: 420 });
  });

  dockBackBtn.addEventListener('click', () => {
    currentProps.controller.dockBackPopoutView('monitor-a');
  });

  return {
    update: syncDom,
  };
};

export default PopControlPanel;
