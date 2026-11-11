import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Lazy probe panel (`eagerMount: false`, default) that mounts only when its tab is first activated.
 * [KO] 탭을 처음 클릭하여 활성화할 때 비로소 마운트되는 지연 마운트(`eagerMount: false`, 기본값) 프로브 패널입니다.
 */
export default function ZuLazyProbePanel(_props: RedDokiaViewRenderProps) {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        Lazy Probe (eagerMount: false)
      </strong>
      <div className="rd-panel-mono-card">
        First mounted when tab first activated: {mountedAt}
      </div>
    </div>
  );
}
