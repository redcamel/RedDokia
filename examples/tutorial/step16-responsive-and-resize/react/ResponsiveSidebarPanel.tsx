import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Responsive sidebar panel displaying its live dimensions and auto-collapse breakpoint threshold.
 * [KO] 현재 픽셀 크기와 반응형 자동 접힘(`responsiveCollapse`) 임계 폭을 표시하는 사이드바 패널입니다.
 */
export default function ResponsiveSidebarPanel({
  viewId,
  viewSpec,
  width,
  height,
}: RedDokiaViewRenderProps) {
  const isLeft = viewId === 'left-sidebar';

  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        {viewSpec?.title ?? viewId}
      </strong>
      <div className="rd-panel-mono-card">
        {Math.round(width)} × {Math.round(height)} px
      </div>
      <div className="rd-panel-body">
        {isLeft
          ? 'Auto-collapses when viewport width drops below 680px.'
          : 'Auto-collapses first when viewport width drops below 920px.'}
      </div>
    </div>
  );
}
