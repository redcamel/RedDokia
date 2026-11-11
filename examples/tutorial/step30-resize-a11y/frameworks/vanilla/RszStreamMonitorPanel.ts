import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

/**
 * [EN] Writes 120fps resize stream metrics directly to DOM `textContent`.
 * [KO] 120fps 리사이즈 스트림 지표를 DOM `textContent`에 직접 기록합니다.
 */
export function writeResizeStreamDom(
  viewId: string,
  w: number,
  h: number
): void {
  resizeTickCount += 1;
  if (streamSpanEl !== null) {
    streamSpanEl.textContent = `#${resizeTickCount} · ${viewId} → ${w | 0} × ${h | 0} px`;
  }
}

/**
 * [EN] Pure DOM panel mount handler for the 120fps Resize Stream Monitor ('rsz-stream-monitor').
 * [KO] 120fps 리사이즈 스트림 모니터('rsz-stream-monitor')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const RszStreamMonitorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 30 · 120fps Direct-DOM Resize &amp; A11y</div>
      <div class="rd-panel-mono-card">
        Live <code class="rd-panel-inline-code">onViewResize</code> DOM Stream:<br />
        <span data-rsz-stream style="color:var(--rd-accent);font-weight:700;font-size:13px;">
          Drag any sash or use keyboard arrows...
        </span>
      </div>
      <div class="rd-panel-body">
        Updates <code class="rd-panel-inline-code">HTMLSpanElement.textContent</code> directly without reactive state overhead (0 heap re-renders during drag). Committed size: <strong data-committed>${Math.round(width)} × ${Math.round(height)} px</strong>.
      </div>
    </div>
  `;

  streamSpanEl = container.querySelector<HTMLSpanElement>('[data-rsz-stream]');
  const committedEl = container.querySelector('[data-committed]')!;

  return {
    update: ({ width: w, height: h }) => {
      committedEl.textContent = `${Math.round(w)} × ${Math.round(h)} px`;
    },
    unmount: () => {
      streamSpanEl = null;
    },
  };
};

export default RszStreamMonitorPanel;
