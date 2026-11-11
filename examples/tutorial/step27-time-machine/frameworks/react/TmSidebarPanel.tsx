import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] History sidebar panel ('tm-sidebar') explaining which actions push onto the layout history stack.
 * [KO] 어떤 구조 변경 동작이 히스토리 스택에 기록되는지 설명하는 사이드바 패널('tm-sidebar')입니다.
 */
export default function TmSidebarPanel(_props: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Left Sidebar</strong>
      <div className="rd-panel-body">
        Structural changes (splits, docks, collapse, sash release) push
        snapshots onto the history stack.
      </div>
    </div>
  );
}
