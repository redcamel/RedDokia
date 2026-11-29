import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left panel: tests floating a non-closable tab (`closable: false`) and Zero-Unmount counter state preservation.
 * [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅·팝아웃 동작과 카운터 상태 보존을 테스트합니다.
 */
export default function NonClosableTabPanel({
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
      <h3 style={{ margin: '0 0 8px' }}>Non-Closable Tab</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        Configured with <code>closable: false</code> and{' '}
        <code>eagerMount: true</code> (currently <code>{mode}</code>). Close (×)
        buttons stay hidden even when floated or popped out.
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
              Float Non-Closable Tab
            </button>
          ))}
      </div>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Increment the counter, then float with <code>Alt + Drag</code> or
        right-click the tab → <code>Pop-out</code> (<code>popoutFavicon</code>)
        and re-dock — the counter stays intact.
      </p>
    </div>
  );
}
