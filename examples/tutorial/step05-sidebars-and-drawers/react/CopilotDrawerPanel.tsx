import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Right slide-over drawer panel ('copilot-drawer') configured via `edgeDrawerSlots: ['right-top']`.
 * [KO] `edgeDrawerSlots: ['right-top']` 설정으로 중앙 뷰포트를 리사이즈하지 않고 서랍처럼 열리는 오버레이 드로어 패널('copilot-drawer')입니다.
 */
export default function CopilotDrawerPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            SLIDE-OVER DRAWER · right-top
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          AI Drawer ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Floats over the workspace as an overlay drawer without triggering a layout reflow on the center editor.
        </p>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Close Drawer
        </button>
      </div>
    </div>
  );
}
