import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const leftBtn: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  textAlign: 'left',
};

/**
 * [EN] Stateful Monitor A panel ('pop-monitor-a') proving state preservation across OS window portals.
 * [KO] OS 윈도우 포털 이동 간에도 내부 상태가 유지됨을 증명하는 Monitor A 패널('pop-monitor-a')입니다.
 */
export default function PopMonitorAPanel(_props: RedDokiaViewRenderProps) {
  // [EN] Local state preserved when moving into and out of a popout window
  // [KO] 팝아웃 창 분리 및 복귀 시에도 초기화되지 않고 유지되는 로컬 카운터 상태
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
        style={leftBtn}
        onClick={() => setCount(c => c + 1)}
      >
        Increment (+1) — Preserved Across OS Window Portal
      </button>
    </div>
  );
}
