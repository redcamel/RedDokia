var e=`import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Stateful Monitor A panel ('monitor-a') proving state preservation across OS window portals.
 * [KO] OS 브라우저 창 분리 및 본체 복귀 간에도 내부 상태가 유지됨을 증명하는 Monitor A 패널입니다.
 */
export default function MonitorAPanel(_props: RedDokiaViewRenderProps) {
  const [count, setCount] = useState(1);

  return (
    <div style={{ padding: 20 }}>
      <h3>Monitor A</h3>
      <ul>
        <li>
          Live counter: <strong>{count}</strong>
        </li>
        <li>
          State stays intact when popped out via <code>popoutView()</code> and
          docked back
        </li>
      </ul>
      <button type="button" onClick={() => setCount(c => c + 1)}>
        Increment (+1) — Preserved Across OS Window
      </button>
    </div>
  );
}
`;export{e as default};