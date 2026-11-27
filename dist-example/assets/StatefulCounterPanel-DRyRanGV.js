var e=`import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Stateful counter and text input panel that stays mounted (Zero-Unmount) when torn off into a floating window or redocked.
 * [KO] 플로팅 창으로 분리(\`floatView\`)하거나 재도킹(\`redockFloatingGroup\`)해도 언마운트 없이 카운터와 입력값이 그대로 보존되는 패널입니다.
 */
export default function StatefulCounterPanel({
  viewId,
  groupId,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const [count, setCount] = useState(1);
  const [note, setNote] = useState('Draft shader parameters...');

  const floatingGroup = (layoutState.floatingGroups ?? []).find((group) =>
    group.views.includes(viewId)
  );

  return (
    <div style={{ padding: 20 }}>
      <h3>Stateful Counter</h3>
      <ul>
        <li>
          Counter: <strong>{count}</strong>
        </li>
        <li>
          Host group:{' '}
          <strong>
            {floatingGroup ? \`\${floatingGroup.id} (Floating)\` : groupId}
          </strong>
        </li>
        <li>
          Hold <code>Alt</code> while dragging any tab to tear it off into a
          floating window
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          type="text"
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Type anything here before floating..."
        />
        <button type="button" onClick={() => setCount(c => c + 1)}>
          Increment (+1)
        </button>
        {floatingGroup ? (
          <button
            type="button"
            onClick={() => controller.redockFloatingGroup(floatingGroup.id)}
          >
            Re-Dock to Grid (redockFloatingGroup)
          </button>
        ) : (
          <button
            type="button"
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
    </div>
  );
}
`;export{e as default};