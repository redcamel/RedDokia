import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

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
 * [EN] Pure DOM center viewport panel displaying live 120fps `onViewResize` telemetry and responsive sidebar controls.
 * [KO] 실시간 `onViewResize` 스트림과 반응형 사이드바 토글을 시연하는 순수 DOM 중앙 뷰포트 패널입니다.
 */
const ResizeStreamPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 16 · Responsive Collapse &amp; Live Resize</div>
      <div class="rd-panel-mono-card">
        Live <code class="rd-panel-inline-code">onViewResize</code> Stream:<br />
        <span data-rsz-stream style="color:var(--rd-accent);font-weight:700;font-size:13px;">
          Drag any splitter or resize the browser window...
        </span>
      </div>
      <div class="rd-panel-body">
        Committed center size: <strong data-committed>${Math.round(initialProps.width)} × ${Math.round(initialProps.height)} px</strong>.
        With <code class="rd-panel-inline-code">responsiveCollapse: true</code>, narrowing the viewport automatically folds <code class="rd-panel-inline-code">right</code> (&lt;920px) then <code class="rd-panel-inline-code">left</code> (&lt;680px).
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-toggle-left>Toggle Left Sidebar</button>
        <button type="button" class="rd-panel-btn" data-toggle-right>Toggle Right Sidebar</button>
      </div>
    </div>
  `;

  streamSpanEl = container.querySelector<HTMLSpanElement>('[data-rsz-stream]');
  const committedEl = container.querySelector<HTMLElement>('[data-committed]')!;
  const leftBtn = container.querySelector<HTMLButtonElement>('[data-toggle-left]')!;
  const rightBtn = container.querySelector<HTMLButtonElement>('[data-toggle-right]')!;

  leftBtn.addEventListener('click', () => {
    currentProps.controller.toggleLeftColumn();
  });

  rightBtn.addEventListener('click', () => {
    currentProps.controller.toggleRightColumn();
  });

  return {
    update: (props: RedDokiaViewRenderProps) => {
      currentProps = props;
      committedEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)} px`;
    },
    unmount: () => {
      streamSpanEl = null;
    },
  };
};

export default ResizeStreamPanel;
