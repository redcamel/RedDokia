import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left panel: tests floating a non-closable tab (`closable: false`) while preserving live input state (Zero-Unmount).
 * [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅(× 버튼 숨김)과 입력 상태 보존(Zero-Unmount)을 테스트합니다.
 */
export default function NonClosableTabPanel({
  viewId,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const [note, setNote] = useState('State survives floating...');
  const floatingGroup = (layoutState.floatingGroups ?? []).find((group) =>
    group.views.includes(viewId)
  );

  return (
    <div style={{ padding: 20 }}>
      <h3>1. Non-Closable Tab</h3>
      <ul>
        <li>
          <code>closable: false</code> — close (×) button stays hidden even when floated
        </li>
        <li>Edit the text below and float/redock to verify state keep-alive</li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Type before floating..."
        />
        {floatingGroup ? (
          <button
            type="button"
            onClick={() => controller.redockFloatingGroup(floatingGroup.id)}
          >
            Re-Dock to Grid
          </button>
        ) : (
          <button type="button" onClick={() => controller.floatView(viewId)}>
            Float Non-Closable Tab
          </button>
        )}
      </div>
    </div>
  );
}
