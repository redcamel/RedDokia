import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM secondary Monitor B panel included during group popout.
 * [KO] 그룹 단위 팝아웃 시 함께 분리되는 보조 순수 DOM Monitor B 패널입니다.
 */
const MonitorBPanel: RedDokiaViewMountHandler = container => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Monitor B · Secondary Feed</strong>
      <div class="rd-panel-body">
        Included when <code class="rd-panel-inline-code">popoutGroup('right')</code> launches a multi-tab OS popout window.
      </div>
    </div>
  `;
};

export default MonitorBPanel;
