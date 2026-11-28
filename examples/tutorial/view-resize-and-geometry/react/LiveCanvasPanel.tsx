import { useEffect, useRef, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] HiDPI responsive `<canvas>` that resizes via `width`/`height` props and reacts to `active`/`visible` state changes.
 * [KO] `width`/`height` props로 HiDPI 캔버스를 리사이즈하고, `active`/`visible` 가시성 상태에 반응하는 패널입니다.
 */
export default function LiveCanvasPanel({
  width,
  height,
  active,
  visible,
}: RedDokiaViewRenderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);
  const frameRef = useRef(0);
  const [frames, setFrames] = useState(0);

  const isRunning = active && visible !== false;
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // [EN] Measure actual laid-out canvas dimensions from DOM instead of magic offsets
    // [KO] 매직 넘버 계산 대신 실제 DOM에 배치된 캔버스 크기를 직접 측정
    const canvasWidth = Math.max(1, canvas.clientWidth);
    const canvasHeight = Math.max(1, canvas.clientHeight);
    setCanvasSize((prev) =>
      prev.width === canvasWidth && prev.height === canvasHeight
        ? prev
        : { width: canvasWidth, height: canvasHeight }
    );
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = () => {
      const midY = canvasHeight * 0.5;
      const amplitude = Math.max(14, canvasHeight * 0.24);
      const phase = phaseRef.current;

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

    drawFrame();
    if (!isRunning) return;

    let rafId = 0;
    const tick = () => {
      phaseRef.current += 0.04;
      frameRef.current += 1;
      drawFrame();
      if ((frameRef.current & 7) === 0) {
        setFrames(frameRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [width, height, isRunning]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: 20,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h3 style={{ marginTop: 0 }}>
        Live HiDPI Canvas —{' '}
        <span style={{ color: isRunning ? '#10b981' : '#f59e0b' }}>
          {isRunning ? 'RUNNING' : 'PAUSED'}
        </span>
      </h3>
      <p style={{ opacity: 0.85, margin: '0 0 12px' }}>
        Viewport: <strong>{Math.round(width)} × {Math.round(height)}px</strong> ·
        Canvas: <strong>{canvasSize.width} × {canvasSize.height}px</strong> ·
        Frames: <strong>{frames}</strong>
      </p>
      <div style={{ flex: 1, minHeight: 0 }}>
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            borderRadius: 6,
            border: '1px solid var(--rd-border)',
          }}
        />
      </div>
    </div>
  );
}
