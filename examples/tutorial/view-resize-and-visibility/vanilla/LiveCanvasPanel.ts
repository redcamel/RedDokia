import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const LiveCanvasPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 style="margin-top: 0">Live HiDPI Canvas — <span data-state></span></h3>
      <p style="font-size: 13px; opacity: 0.85; margin: 0 0 12px">
        Viewport: <strong data-vp></strong> ·
        Canvas: <strong data-cs></strong> ·
        Frames: <strong data-frames>0</strong>
      </p>
      <canvas data-canvas style="display: block; border-radius: 6px; border: 1px solid var(--rd-border)"></canvas>
    </div>
  `;

  const stateEl = container.querySelector<HTMLElement>('[data-state]')!;
  const vpEl = container.querySelector<HTMLElement>('[data-vp]')!;
  const csEl = container.querySelector<HTMLElement>('[data-cs]')!;
  const framesEl = container.querySelector<HTMLElement>('[data-frames]')!;
  const canvas = container.querySelector<HTMLCanvasElement>('[data-canvas]')!;
  const ctx = canvas.getContext('2d');

  let canvasW = 120;
  let canvasH = 120;
  let dpr = window.devicePixelRatio || 1;
  let isRunning = false;
  let phase = 0;
  let frameCount = 0;
  let rafId = 0;

  const drawFrame = () => {
    if (!ctx) return;
    const w = canvasW;
    const h = canvasH;
    const midY = h * 0.5;
    const amp = Math.max(14, h * 0.24);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0f1218';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < w; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = midY + Math.sin(x * 0.025 + phase) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) {
      const y = midY + Math.cos(x * 0.018 - phase * 1.3) * (amp * 0.6);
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
    const nextW = Math.max(120, Math.floor(props.width - 40));
    const nextH = Math.max(120, Math.floor(props.height - 130));
    const nextRunning = props.isActive && props.visible !== false;

    vpEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)}px`;
    csEl.textContent = `${nextW} × ${nextH}px`;
    stateEl.textContent = nextRunning ? 'RUNNING' : 'PAUSED';
    stateEl.style.color = nextRunning ? '#10b981' : '#f59e0b';

    if (nextW !== canvasW || nextH !== canvasH) {
      canvasW = nextW;
      canvasH = nextH;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(canvasW * dpr);
      canvas.height = Math.floor(canvasH * dpr);
      canvas.style.width = `${canvasW}px`;
      canvas.style.height = `${canvasH}px`;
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
