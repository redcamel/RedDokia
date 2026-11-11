import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

function bindStreamSpan(el: HTMLSpanElement | null): void {
  streamSpanEl = el;
}

/**
 * [EN] Writes 120fps resize stream metrics directly to DOM `textContent` without triggering React state re-renders.
 * [KO] React `setState` 리렌더링 없이 120fps 리사이즈 스트림 지표를 DOM `textContent`에 직접 기록합니다.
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
  const domSpan = document.querySelector<HTMLSpanElement>('[data-rsz-stream]');
  if (domSpan !== null && domSpan !== streamSpanEl) {
    domSpan.textContent = text;
  }
}

const streamSpanStyle: React.CSSProperties = {
  color: 'var(--rd-accent)',
  fontWeight: 700,
  fontSize: 13,
};

/**
 * [EN] 120fps Resize Stream Monitor panel ('rsz-stream-monitor') demonstrating zero-GC direct-DOM updates.
 * [KO] Zero-GC 직접 DOM 갱신을 시연하는 120fps 리사이즈 스트림 모니터 패널('rsz-stream-monitor')입니다.
 */
export default function RszStreamMonitorPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 30 · 120fps Direct-DOM Resize &amp; A11y
      </div>
      <div className="rd-panel-mono-card">
        Live <code className="rd-panel-inline-code">onViewResize</code> DOM
        Stream:
        <br />
        <span ref={bindStreamSpan} data-rsz-stream style={streamSpanStyle}>
          Drag any sash or use keyboard arrows...
        </span>
      </div>
      <div className="rd-panel-body">
        Updates{' '}
        <code className="rd-panel-inline-code">
          HTMLSpanElement.textContent
        </code>{' '}
        directly without React{' '}
        <code className="rd-panel-inline-code">setState</code> (0 heap
        re-renders during drag). Committed size:{' '}
        <strong>
          {Math.round(width)} × {Math.round(height)} px
        </strong>
        .
      </div>
    </div>
  );
}
