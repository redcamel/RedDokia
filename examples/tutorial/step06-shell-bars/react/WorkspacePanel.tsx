import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Left workspace sidebar panel ('workspace') synchronized with the TopBar View menu and EdgeBar rail.
 * [KO] 상단 TopBar View 메뉴, 좌측 EdgeBar 레일, 하단 StatusBar 카운터와 연동되는 사이드바 패널('workspace')입니다.
 */
export default function WorkspacePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            SIDEBAR · {Math.round(width)} × {Math.round(height)}px
          </span>
        </div>
        <p className="rd-panel-body" style={{ marginTop: 10 }}>
          Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
        </p>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleLeftColumn()}
        >
          Hide Sidebar
        </button>
      </div>
    </div>
  );
}
