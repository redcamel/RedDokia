import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Center editor panel ('editor') with controls comparing push sidebars (`left-top`, `bottom`) against slide-over drawers (`right-top`).
 * [KO] 일반 분할 사이드바(`left-top`, `bottom`)와 슬라이드 오버 드로어(`right-top`)의 동작 차이를 비교·제어하는 중앙 에디터 패널('editor')입니다.
 */
export default function EditorPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            SIDEBARS VS. SLIDE-OVER DRAWERS
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          Workspace.tsx ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Standard sidebars (<code className="rd-panel-inline-code">left-top</code>,{' '}
          <code className="rd-panel-inline-code">bottom</code>) push and resize the center grid, while slots in{' '}
          <code className="rd-panel-inline-code">
            {"edgeDrawerSlots={['right-top']}"}
          </code>{' '}
          slide over as an overlay without resizing the editor.
        </p>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlot('left-top')}
        >
          Toggle Left Sidebar
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlot('bottom')}
        >
          Toggle Bottom Terminal
        </button>
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
        >
          Toggle Right AI Drawer
        </button>
      </div>
    </div>
  );
}
