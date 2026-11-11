import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Displays real-time viewport bounds (`width`, `height`) and current docking host (`viewId`, `groupId`).
 * [KO] 패널의 실시간 뷰포트 크기(`width`, `height`)와 현재 소속된 도킹 그룹(`viewId`, `groupId`)을 표시합니다.
 */
export default function LiveBoundsPanel({
  viewId,
  groupId,
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-col">
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            LIVE GEOMETRY
          </span>
        </div>
        <div className="rd-panel-card">
          <div className="rd-panel-viewport-label">Viewport Bounds</div>
          <div className="rd-panel-hero">
            {Math.round(width)} × {Math.round(height)}px
          </div>
          {/*
            [EN] Shows 'floating' when detached from the grid
            [KO] 플로팅 창 분리 시 groupId는 null('floating')로 전환
          */}
          <div className="rd-panel-mono-meta rd-panel-mono-meta--offset">
            view: {viewId} · group: {groupId ?? 'floating'}
          </div>
        </div>
      </div>
      <div>
        {/*
          [EN] Restore layout to `defaultLayout` schema
          [KO] 레이아웃을 초기 `defaultLayout` 상태로 복원
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reset Layout
        </button>
      </div>
    </div>
  );
}
