import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Stateful Monitor A panel ('monitor-a') proving state preservation across OS window portals.
 * [KO] OS 브라우저 창 분리 및 본체 복귀 간에도 내부 상태가 유지됨을 증명하는 Monitor A 패널입니다.
 */
export default function MonitorAPanel(_props: RedDokiaViewRenderProps) {
  const [count, setCount] = useState(1);

  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        Monitor A · Stateful Counter
      </strong>
      <div className="rd-panel-mono-card">
        Live Counter: <strong>{count}</strong>
      </div>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => setCount(c => c + 1)}
      >
        Increment (+1) — Preserved Across OS Window
      </button>
    </div>
  );
}
