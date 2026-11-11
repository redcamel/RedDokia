import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Eager probe panel (`eagerMount: true`) that mounts immediately in the background when the workbench boots.
 * [KO] 워크벤치 부팅 즉시 백그라운드에서 선제 마운트되는 즉시 마운트(`eagerMount: true`) 프로브 패널입니다.
 */
export default function ZuEagerProbePanel(_props: RedDokiaViewRenderProps) {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        Eager Probe (eagerMount: true)
      </strong>
      <div className="rd-panel-mono-card">
        Mounted immediately at boot in background: {mountedAt}
      </div>
    </div>
  );
}
