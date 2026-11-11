import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Lazy Probe view (`eagerMount: false`).
 * [KO] 탭 최초 활성화 시점에 마운트되는 Lazy 프로브 뷰(`eagerMount: false`)용 순수 DOM 마운트 핸들러입니다.
 */
const ZuLazyProbePanel: RedDokiaViewMountHandler = (container) => {
  const mountedAt = new Date().toLocaleTimeString();
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Lazy Probe (eagerMount: false)</strong>
      <div class="rd-panel-mono-card">First mounted when tab first activated: ${mountedAt}</div>
    </div>
  `;
};

export default ZuLazyProbePanel;
