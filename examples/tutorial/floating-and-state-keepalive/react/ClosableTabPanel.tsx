import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Center panel: tests floating a standard closable tab (`dirty: true`) and Zero-Unmount counter state preservation.
 * [KO] 중앙 패널: 닫기 가능한 일반 탭(`dirty: true`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
 */
export default function ClosableTabPanel({
  viewId,
  groupId,
  isFloating,
  isPopout,
  controller,
}: RedDokiaViewRenderProps) {
  const [count, setCount] = useState(0);
  const mode = isPopout ? 'pop-out' : isFloating ? 'floating' : 'docked';

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Closable Tab</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        Configured with default <code>closable: true</code>,{' '}
        <code>dirty: true</code>, and <code>eagerMount: true</code> (currently{' '}
        <code>{mode}</code>). Tab and window close (×) buttons stay available
        when floated.
      </p>
      <div
        style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          marginBottom: 10,
        }}
      >
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Counter: {count} (+1)
        </button>
        {!isPopout &&
          (isFloating && groupId ? (
            <button
              type="button"
              onClick={() => controller.redockFloatingGroup(groupId)}
            >
              Re-Dock to Grid
            </button>
          ) : (
            <button type="button" onClick={() => controller.floatView(viewId)}>
              Float Closable Tab
            </button>
          ))}
      </div>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Increment the counter, then hold <code>Alt + Drag</code> on the tab to
        float or right-click → <code>Pop-out</code> (<code>popoutFavicon</code>)
        to verify Zero-Unmount state preservation.
      </p>
    </div>
  );
}
