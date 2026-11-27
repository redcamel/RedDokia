var e=`import { useEffect, useRef, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] HiDPI responsive \`<canvas>\` that resizes immediately on \`width\`/\`height\` changes and automatically pauses its rAF loop when hidden (\`!isActive || visible === false\`).
 * [KO] \`width\`/\`height\` 변경 시 HiDPI 캔버스를 즉시 리사이즈하고, 탭이 가려지면(\`!isActive || visible === false\`) rAF 루프를 자동 일시정지하는 패널입니다.
 */
export default function LiveCanvasPanel({
  width,
  height,
  isActive,
  visible,
}: RedDokiaViewRenderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);
  const frameRef = useRef(0);
  const [frames, setFrames] = useState(0);

  const isRunning = isActive && visible !== false;
  const canvasWidth = Math.max(120, Math.floor(width - 40));
  const canvasHeight = Math.max(120, Math.floor(height - 130));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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
  }, [canvasWidth, canvasHeight, isRunning]);

  return (
    <div style={{ padding: 20 }}>
      <h3 style={{ marginTop: 0 }}>
        Live HiDPI Canvas —{' '}
        <span style={{ color: isRunning ? '#10b981' : '#f59e0b' }}>
          {isRunning ? 'RUNNING' : 'PAUSED'}
        </span>
      </h3>
      <p style={{ fontSize: 13, opacity: 0.85, margin: '0 0 12px' }}>
        Viewport: <strong>{Math.round(width)} × {Math.round(height)}px</strong> ·
        Canvas: <strong>{canvasWidth} × {canvasHeight}px</strong> ·
        Frames: <strong>{frames}</strong>
      </p>
      <canvas
        ref={canvasRef}
        style={{
          width: canvasWidth,
          height: canvasHeight,
          display: 'block',
          borderRadius: 6,
          border: '1px solid var(--rd-border)',
        }}
      />
    </div>
  );
}
`;export{e as default};