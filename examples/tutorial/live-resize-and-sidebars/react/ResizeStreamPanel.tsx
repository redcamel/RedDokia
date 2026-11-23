import type { RedDokiaViewRenderProps } from 'reddokia';

let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

function bindStreamSpan(el: HTMLSpanElement | null): void {
  streamSpanEl = el;
}

/**
 * [EN] Writes 120fps resize stream metrics directly to DOM `textContent` without triggering React state re-renders.
 * [KO] React `setState` 리렌더링 없이 120fps 리사이즈 지표를 DOM `textContent`에 직접 기록합니다.
 */
export function writeResizeStreamDom(
  viewId: string,
  w: number,
  h: number
): void {
  resizeTickCount += 1;
  const text = `#${resizeTickCount} · ${viewId} → ${w | 0} × ${h | 0} px`;
  if (streamSpanEl !== null) {
    streamSpanEl.textContent = text;
  }
}

/**
 * [EN] Center viewport panel displaying live 120fps `onViewResize` telemetry and responsive sidebar controls.
 * [KO] 중앙 뷰포트에서 실시간 `onViewResize` 픽셀 좌표 스트림과 반응형 사이드바 토글을 시연하는 패널입니다.
 */
export default function ResizeStreamPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Resize Stream</h3>
      <ul>
        <li>
          Live <code>onViewResize</code> stream:{' '}
          <strong ref={bindStreamSpan} data-rsz-stream>
            Drag any splitter or resize the browser window...
          </strong>
        </li>
        <li>
          Committed center size:{' '}
          <strong>
            {Math.round(width)} × {Math.round(height)} px
          </strong>
        </li>
        <li>
          <code>responsiveCollapse</code> folds <code>right</code> (&lt;920px)
          then <code>left</code> (&lt;680px)
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => controller.toggleSidePanel('left')}>
          Toggle Left Sidebar
        </button>
        <button type="button" onClick={() => controller.toggleSidePanel('right')}>
          Toggle Right Sidebar
        </button>
      </div>
    </div>
  );
}
