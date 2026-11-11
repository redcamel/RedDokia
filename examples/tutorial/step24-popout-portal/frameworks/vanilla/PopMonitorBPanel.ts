import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for Monitor B ('pop-monitor-b').
 * [KO] 보조 모니터 패널 Monitor B('pop-monitor-b')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const PopMonitorBPanel: RedDokiaViewMountHandler = container => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Monitor B · Secondary Feed</strong>
      <div class="rd-panel-body">
        Included when <code class="rd-panel-inline-code">popoutGroup('pop-side-group')</code> launches a multi-tab OS popout window.
      </div>
    </div>
  `;
};

export default PopMonitorBPanel;
