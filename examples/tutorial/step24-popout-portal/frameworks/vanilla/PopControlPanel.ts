import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const BTN_PRIMARY_STYLE =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-accent);border:1px solid var(--rd-accent);color:var(--rd-text-on-accent,#ffffff);text-align:left;';
const BTN_STYLE =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);text-align:left;';

/**
 * [EN] Pure DOM panel mount handler for the Popout Portal Control deck ('pop-control').
 * [KO] 팝아웃 포털 컨트롤 데크('pop-control')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const PopControlPanel: RedDokiaViewMountHandler = (container, { controller }) => {
  const formatPopoutIds = () => {
    const ids = controller.getPopoutViewIds();
    return `Popped-out views: [${ids.length > 0 ? ids.join(', ') : 'none'}]`;
  };

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 24 · Multi-Monitor Popout Portal</div>
      <div class="rd-panel-body">
        Detach tabs into native OS browser windows via <code class="rd-panel-inline-code">window.open</code> Portals without unmounting state.
      </div>
      <button type="button" style="${BTN_PRIMARY_STYLE}" data-pop-view>
        popoutView('pop-monitor-a', { width: 540, height: 380 })
      </button>
      <button type="button" style="${BTN_STYLE}" data-pop-group>
        popoutGroup('pop-side-group', { width: 620, height: 420 })
      </button>
      <button type="button" style="${BTN_STYLE}" data-dock-back>
        dockBackPopoutView('pop-monitor-a')
      </button>
      <div class="rd-panel-mono-card" data-popout-readout>${formatPopoutIds()}</div>
    </div>
  `;

  const readoutEl = container.querySelector('[data-popout-readout]')!;

  // [EN] Pop out 'pop-monitor-a' into a standalone OS window
  // [KO] 'pop-monitor-a' 탭을 독립 OS 창으로 팝아웃
  container.querySelector('[data-pop-view]')!.addEventListener('click', () => {
    controller.popoutView('pop-monitor-a', { width: 540, height: 380 });
    readoutEl.textContent = formatPopoutIds();
  });

  // [EN] Pop out all tabs in 'pop-side-group' into a multi-tab OS window
  // [KO] 'pop-side-group'의 모든 탭을 다중 탭 OS 창으로 팝아웃
  container.querySelector('[data-pop-group]')!.addEventListener('click', () => {
    controller.popoutGroup('pop-side-group', { width: 620, height: 420 });
    readoutEl.textContent = formatPopoutIds();
  });

  // [EN] Dock 'pop-monitor-a' back into the main workspace
  // [KO] 팝아웃된 'pop-monitor-a' 뷰를 메인 워크스페이스로 다시 도킹
  container.querySelector('[data-dock-back]')!.addEventListener('click', () => {
    controller.dockBackPopoutView('pop-monitor-a');
    readoutEl.textContent = formatPopoutIds();
  });

  return {
    // [EN] Refresh popped-out view list on layout or dimension updates
    // [KO] 레이아웃 또는 크기 변경 시 팝아웃 뷰 목록 갱신
    update: () => {
      readoutEl.textContent = formatPopoutIds();
    },
  };
};

export default PopControlPanel;
