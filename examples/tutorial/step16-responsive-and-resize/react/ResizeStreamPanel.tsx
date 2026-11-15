import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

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

const streamSpanStyle: React.CSSProperties = {
  color: 'var(--rd-accent)',
  fontWeight: 700,
  fontSize: 13,
};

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
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 16 · Responsive Collapse &amp; Live Resize
      </div>
      <div className="rd-panel-mono-card">
        Live <code className="rd-panel-inline-code">onViewResize</code> Stream:
        <br />
        <span ref={bindStreamSpan} data-rsz-stream style={streamSpanStyle}>
          Drag any splitter or resize the browser window...
        </span>
      </div>
      <div className="rd-panel-body">
        Committed center size:{' '}
        <strong>
          {Math.round(width)} × {Math.round(height)} px
        </strong>
        . With <code className="rd-panel-inline-code">responsiveCollapse: true</code>, narrowing the viewport automatically folds <code className="rd-panel-inline-code">right</code> (&lt;920px) then <code className="rd-panel-inline-code">left</code> (&lt;680px).
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleLeftColumn()}
        >
          Toggle Left Sidebar
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleRightColumn()}
        >
          Toggle Right Sidebar
        </button>
      </div>
    </div>
  );
}
