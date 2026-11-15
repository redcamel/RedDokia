import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Inspector panel displaying active group focus and providing quick navigation back to the center stage.
 * [KO] 현재 활성 그룹 포커스를 표시하고 중앙 스테이지로 포커스를 이동하는 인스펙터 패널입니다.
 */
export default function InspectorPanel({
  groupId,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const isActive = layoutState.activeGroupId === groupId;

  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Inspector Panel</strong>
      <div className="rd-panel-mono-card">
        activeGroupId: <strong>{layoutState.activeGroupId}</strong>
        <br />
        focused: <strong>{isActive ? 'YES' : 'NO'}</strong>
      </div>
      <div className="rd-panel-body">
        Use the external <code className="rd-panel-inline-code">&lt;header&gt;</code> toolbar or{' '}
        <code className="rd-panel-inline-code">focusAdjacentGroup()</code> to move focus across columns.
      </div>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.focusAdjacentGroup('left')}
      >
        ← Focus Left Group
      </button>
    </div>
  );
}
