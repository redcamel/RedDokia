<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height, isActive, visible }: RedDokiaViewRenderProps = $props();
  let canvasEl: HTMLCanvasElement | undefined = $state();
  let frames = $state(0);
  let phase = 0;
  let frameCount = 0;

  let isRunning = $derived(isActive && visible !== false);
  let canvasW = $derived(Math.max(120, Math.floor(width - 40)));
  let canvasH = $derived(Math.max(120, Math.floor(height - 130)));

  $effect(() => {
    const canvas = canvasEl;
    if (!canvas) return;
    const w = canvasW;
    const h = canvasH;
    const running = isRunning;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = () => {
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

    drawFrame();
    if (!running) return;

    let rafId = 0;
    const tick = () => {
      phase += 0.04;
      frameCount += 1;
      drawFrame();
      if ((frameCount & 7) === 0) frames = frameCount;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  });
</script>

<div style="padding: 20px">
  <h3 style="margin-top: 0">
    Live HiDPI Canvas —
    <span style="color: {isRunning ? '#10b981' : '#f59e0b'}">
      {isRunning ? 'RUNNING' : 'PAUSED'}
    </span>
  </h3>
  <p style="font-size: 13px; opacity: 0.85; margin: 0 0 12px">
    Viewport: <strong>{Math.round(width)} × {Math.round(height)}px</strong> ·
    Canvas: <strong>{canvasW} × {canvasH}px</strong> ·
    Frames: <strong>{frames}</strong>
  </p>
  <canvas
    bind:this={canvasEl}
    style="
      width: {canvasW}px;
      height: {canvasH}px;
      display: block;
      border-radius: 6px;
      border: 1px solid var(--rd-border);
    "
  ></canvas>
</div>
