/**
 * [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
 * [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const LiveCanvasPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="width: 100%; height: 100%; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column">
      <h3 style="margin-top: 0">Live HiDPI Canvas — <span data-state></span></h3>
      <p style="opacity: 0.85; margin: 0 0 12px">
        Viewport: <strong data-vp></strong> ·
        Canvas: <strong data-cs></strong> ·
        Frames: <strong data-frames>0</strong>
      </p>
      <div style="flex: 1; min-height: 0">
        <canvas data-canvas style="width: 100%; height: 100%; display: block; border-radius: 6px; border: 1px solid var(--rd-border)"></canvas>
      </div>
    </div>
  `;

  const stateEl = container.querySelector<HTMLElement>('[data-state]')!;
  const viewportSizeEl = container.querySelector<HTMLElement>('[data-vp]')!;
  const canvasSizeEl = container.querySelector<HTMLElement>('[data-cs]')!;
  const framesEl = container.querySelector<HTMLElement>('[data-frames]')!;
  const canvas = container.querySelector<HTMLCanvasElement>('[data-canvas]')!;
  const ctx = canvas.getContext('2d');

  let canvasWidth = 120;
  let canvasHeight = 120;
  let dpr = window.devicePixelRatio || 1;
  let isRunning = false;
  let phase = 0;
  let frameCount = 0;
  let rafId = 0;

  const drawFrame = () => {
    if (!ctx) return;
    const midY = canvasHeight * 0.5;
    const amplitude = Math.max(14, canvasHeight * 0.24);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0f1218';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < canvasWidth; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, canvasHeight);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(canvasWidth, midY);
    ctx.stroke();

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= canvasWidth; x += 4) {
      const y = midY + Math.sin(x * 0.025 + phase) * amplitude;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= canvasWidth; x += 4) {
      const y = midY + Math.cos(x * 0.018 - phase * 1.3) * (amplitude * 0.6);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  const tick = () => {
    if (!isRunning) return;
    phase += 0.04;
    frameCount += 1;
    drawFrame();
    if ((frameCount & 7) === 0) {
      framesEl.textContent = String(frameCount);
    }
    rafId = requestAnimationFrame(tick);
  };

  const syncDom = (props: RedDokiaViewRenderProps) => {
    // [EN] Read actual laid-out canvas dimensions directly from DOM
    // [KO] 매직 넘버 계산 대신 실제 DOM에 배치된 캔버스 크기를 직접 측정
    const nextWidth = Math.max(1, canvas.clientWidth);
    const nextHeight = Math.max(1, canvas.clientHeight);
    const nextRunning = props.active && props.visible !== false;

    viewportSizeEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)}px`;
    canvasSizeEl.textContent = `${nextWidth} × ${nextHeight}px`;
    stateEl.textContent = nextRunning ? 'RUNNING' : 'PAUSED';
    stateEl.style.color = nextRunning ? '#10b981' : '#f59e0b';

    if (nextWidth !== canvasWidth || nextHeight !== canvasHeight) {
      canvasWidth = nextWidth;
      canvasHeight = nextHeight;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(canvasWidth * dpr);
      canvas.height = Math.floor(canvasHeight * dpr);
      drawFrame();
    }

    if (nextRunning && !isRunning) {
      isRunning = true;
      rafId = requestAnimationFrame(tick);
    } else if (!nextRunning && isRunning) {
      isRunning = false;
      cancelAnimationFrame(rafId);
    }
  };

  syncDom(initialProps);

  return {
    update: syncDom,
    unmount() {
      isRunning = false;
      cancelAnimationFrame(rafId);
    },
  };
};

export default LiveCanvasPanel;
