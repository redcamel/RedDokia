import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

let canvasMounts = 0;
let canvasUnmounts = 0;

/**
 * [EN] Pure DOM panel mount handler for the stateful Keep-Alive canvas view (`zu-keepalive-canvas`).
 * [KO] 그룹 이동 및 플로팅 시에도 언마운트되지 않는 Keep-Alive 뷰(`zu-keepalive-canvas`)의 순수 DOM 마운트 핸들러입니다.
 */
const ZuKeepAliveCanvasPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;
  let ticks = 0;
  canvasMounts += 1;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 22 · Zero-Unmount Keep-Alive</div>
      <div class="rd-panel-mono-card" data-readout></div>
      <input class="rd-panel-input" value="WebGL Context #1" />
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-plus>+10 Ticks</button>
        <button type="button" class="rd-panel-btn" data-move>Move Right</button>
        <button type="button" class="rd-panel-btn" data-float>Float Tab</button>
      </div>
    </div>
  `;

  const readoutEl = container.querySelector<HTMLElement>('[data-readout]')!;

  const renderReadout = () => {
    readoutEl.innerHTML = `Mounts: <strong>${canvasMounts}</strong> · DOM Unmount: <strong>${canvasUnmounts}</strong> · Timer: <strong>${ticks}s</strong> · Host: <strong>${currentProps.groupId ?? 'floating'}</strong>`;
  };

  renderReadout();

  // [EN] Live timer that continues ticking across dock moves and floating transitions
  // [KO] 그룹 간 도킹 이동 및 플로팅 전환 중에도 끊기지 않고 동작하는 타이머
  const timerId = window.setInterval(() => {
    ticks += 1;
    renderReadout();
  }, 1000);

  container.querySelector('[data-plus]')!.addEventListener('click', () => {
    ticks += 10;
    renderReadout();
  });

  container.querySelector('[data-move]')!.addEventListener('click', () => {
    currentProps.controller.dockViewToGroup(
      'zu-keepalive-canvas',
      'zu-right-group',
      'center'
    );
  });

  container.querySelector('[data-float]')!.addEventListener('click', () => {
    currentProps.controller.floatView('zu-keepalive-canvas', {
      width: 340,
      height: 240,
    });
  });

  return {
    update: (nextProps: RedDokiaViewRenderProps) => {
      currentProps = nextProps;
      renderReadout();
    },
    unmount: () => {
      canvasUnmounts += 1;
      window.clearInterval(timerId);
    },
  };
};

export default ZuKeepAliveCanvasPanel;
