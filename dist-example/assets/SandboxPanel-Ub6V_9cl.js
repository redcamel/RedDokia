var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sandbox panel that can split its group or move across columns to record layout history and test persistence.
 * [KO] 그룹 분할이나 컬럼 이동을 통해 레이아웃 히스토리(Undo/Redo)와 JSON 저장을 테스트하는 샌드박스 패널입니다.
 */
export default function SandboxPanel({
  viewId,
  viewSpec,
  groupId,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>
        {viewSpec?.title ?? viewId} (<code>{groupId}</code>)
      </h3>
      <ul>
        <li>
          Drag this tab, resize splitters, or click below to record a layout
          snapshot in the Undo stack
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => groupId && controller.splitGroup(groupId, 'vertical')}
        >
          Split Vertical
        </button>
        <button
          type="button"
          onClick={() => controller.floatView(viewId)}
        >
          Float Tab
        </button>
      </div>
    </div>
  );
}
`;export{e as default};