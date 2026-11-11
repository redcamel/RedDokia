import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the History Sidebar ('tm-sidebar').
 * [KO] 좌측 히스토리 사이드바('tm-sidebar')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const TmSidebarPanel: RedDokiaViewMountHandler = container => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Left Sidebar</strong>
      <div class="rd-panel-body">
        Structural changes (splits, docks, collapse, sash release) push snapshots onto the history stack.
      </div>
    </div>
  `;
};

export default TmSidebarPanel;
