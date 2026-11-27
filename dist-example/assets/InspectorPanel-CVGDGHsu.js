var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Inspector panel displaying active group focus and providing quick navigation back to \`contents\`.
 * [KO] 현재 활성 그룹 포커스를 표시하고 중앙 작업 영역(\`contents\`)으로 포커스를 이동하는 인스펙터 패널입니다.
 */
export default function InspectorPanel({
  groupId,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const isActive = layoutState.activeGroupId === groupId;

  return (
    <div style={{ padding: 20 }}>
      <h3>Inspector</h3>
      <ul>
        <li>
          <code>activeGroupId</code>: <strong>{layoutState.activeGroupId}</strong>
        </li>
        <li>
          Group focused: <strong>{isActive ? 'YES' : 'NO'}</strong>
        </li>
        <li>
          Use the external <code>&lt;header&gt;</code> toolbar or the button below to
          control group focus.
        </li>
      </ul>
      <button
        type="button"
        onClick={() =>
          controller.openView('entity-template', { targetGroupId: 'contents' })
        }
      >
        Focus Contents
      </button>
    </div>
  );
}
`;export{e as default};