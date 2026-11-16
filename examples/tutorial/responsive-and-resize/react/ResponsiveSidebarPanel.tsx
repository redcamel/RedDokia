import type { RedDokiaViewRenderProps } from 'reddokia';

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
    <div style={{ padding: 20 }}>
      <h3>{viewSpec?.title ?? viewId}</h3>
      <ul>
        <li>
          Size:{' '}
          <strong>
            {Math.round(width)} × {Math.round(height)} px
          </strong>
        </li>
        <li>
          {isLeft ? (
            <>
              Auto-collapses when viewport width drops below{' '}
              <code>680px</code>
            </>
          ) : (
            <>
              Auto-collapses first when viewport width drops below{' '}
              <code>920px</code>
            </>
          )}
        </li>
      </ul>
    </div>
  );
}
