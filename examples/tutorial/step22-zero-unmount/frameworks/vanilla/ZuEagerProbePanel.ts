import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Eager Probe view (`eagerMount: true`).
 * [KO] 워크벤치 부팅 즉시 백그라운드에서 선제 마운트되는 Eager 프로브 뷰(`eagerMount: true`)용 순수 DOM 마운트 핸들러입니다.
 */
const ZuEagerProbePanel: RedDokiaViewMountHandler = (container) => {
  const mountedAt = new Date().toLocaleTimeString();
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Eager Probe (eagerMount: true)</strong>
      <div class="rd-panel-mono-card">Mounted immediately at boot in background: ${mountedAt}</div>
    </div>
  `;
};

export default ZuEagerProbePanel;
