import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: '8px',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  fontSize: '13px',
  outline: 'none',
};

/**
 * [EN] Stateful counter and text input panel that stays mounted (Zero-Unmount) when torn off into a floating window or redocked.
 * [KO] 플로팅 창으로 분리(`floatView`)하거나 재도킹(`redockFloatingGroup`)해도 언마운트 없이 카운터와 입력값이 그대로 보존되는 패널입니다.
 */
export default function StatefulCounterPanel({
  viewId,
  groupId,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const [count, setCount] = useState(1);
  const [note, setNote] = useState('Draft shader parameters...');

  const floatingGroup = (layoutState.floatingGroups ?? []).find(fg =>
    fg.views.includes(viewId)
  );

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 13 · Zero-Unmount &amp; Floating Tear-Off
      </div>
      <div className="rd-panel-mono-card">
        Counter: <strong>{count}</strong> · Host Group:{' '}
        <strong>{floatingGroup ? `${floatingGroup.id} (Floating)` : groupId}</strong>
      </div>
      <input
        type="text"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="Type anything here before floating..."
        style={inputStyle}
      />
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => setCount(c => c + 1)}
        >
          Increment (+1)
        </button>
        {floatingGroup ? (
          <button
            type="button"
            className="rd-panel-btn rd-panel-btn--primary"
            onClick={() => controller.redockFloatingGroup(floatingGroup.id)}
          >
            Re-Dock to Grid (redockFloatingGroup)
          </button>
        ) : (
          <button
            type="button"
            className="rd-panel-btn rd-panel-btn--primary"
            onClick={() =>
              controller.floatView(viewId, {
                left: 60,
                top: 48,
                width: 360,
                height: 250,
              })
            }
          >
            Float This Tab (floatView)
          </button>
        )}
      </div>
      <div className="rd-panel-body">
        Tip: Hold <code className="rd-panel-inline-code">Alt</code> while dragging any tab to tear it off into a floating window!
      </div>
    </div>
  );
}
