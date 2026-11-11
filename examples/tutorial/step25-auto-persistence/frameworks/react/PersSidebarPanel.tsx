import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Explorer sidebar panel ('pers-sidebar') displaying live width and layout reset action.
 * [KO] 실시간 폭 표시 및 레이아웃 초기화 버튼을 제공하는 탐색기 사이드바 패널('pers-sidebar')입니다.
 */
export default function PersSidebarPanel({
  width,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        Sidebar ({Math.round(width)}px)
      </strong>
      <div className="rd-panel-body">
        Drag the sash or split panels, then click <strong>Remount</strong>{' '}
        above.
      </div>
      {/*
        [EN] Reset layout back to `defaultLayout` and clear persisted state
        [KO] 저장된 상태를 초기화하고 기본 레이아웃(`defaultLayout`)으로 복원
      */}
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.resetLayout()}
      >
        resetLayout()
      </button>
    </div>
  );
}
