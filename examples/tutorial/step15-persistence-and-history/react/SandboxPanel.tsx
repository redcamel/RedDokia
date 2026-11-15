import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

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
    <div className="rd-panel-root">
      <div className="rd-panel-row">
        <strong className="rd-panel-subheading">
          {viewSpec?.title ?? viewId}
        </strong>
        <span className="rd-panel-badge">{groupId}</span>
      </div>
      <div className="rd-panel-body">
        Drag this tab, resize splitters, or click below to record a layout snapshot in the Undo stack:
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => groupId && controller.splitGroup(groupId, 'vertical')}
        >
          Split Vertical
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.moveActiveViewToAdjacentGroup('right')}
        >
          Move Tab Right →
        </button>
      </div>
    </div>
  );
}
