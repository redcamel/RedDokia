import { useEffect, useRef } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import {
  scenePersistenceMeta,
  sceneTransformState,
  subscribeSceneTransform,
} from '../sceneState';

const DEG_TO_RAD = Math.PI / 180;

/**
 * [EN] HiDPI responsive `<canvas>` rendering a rectangle driven by `sceneTransformState` and syncing its tab `dirty` state.
 * [KO] `sceneTransformState`를 읽어 사각형을 그리고, 문서 수정 여부에 따라 탭의 `dirty` 상태를 동기화하는 HiDPI 반응형 `<canvas>` 패널입니다.
 */
export default function CanvasStagePanel({
  viewId,
  controller,
  width,
  height,
}: RedDokiaViewRenderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasWidth = Math.max(120, Math.floor(width));
  const canvasHeight = Math.max(120, Math.floor(height));

  useEffect(() => {
    const syncDirtyTab = () => {
      controller.updateView(viewId, { dirty: scenePersistenceMeta.isDirty });
    };
    syncDirtyTab();
    return subscribeSceneTransform(syncDirtyTab);
  }, [controller, viewId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(canvasHeight * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = () => {
      const centerX = canvasWidth * 0.5;
      const centerY = canvasHeight * 0.5;
      const { color, width: rectW, height: rectH, x, y, rotationDeg } =
        sceneTransformState;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0e1117';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // [EN] Subtle background grid
    // [KO] 배경 격자 렌더링
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = centerX % 32; gx < canvasWidth; gx += 32) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvasHeight);
      }
      for (let gy = centerY % 32; gy < canvasHeight; gy += 32) {
        ctx.moveTo(0, gy);
        ctx.lineTo(canvasWidth, gy);
      }
      ctx.stroke();

      // [EN] Origin crosshair
    // [KO] 원점 십자선 렌더링
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(centerX - 10, centerY);
      ctx.lineTo(centerX + 10, centerY);
      ctx.moveTo(centerX, centerY - 10);
      ctx.lineTo(centerX, centerY + 10);
      ctx.stroke();

      // [EN] Transformed rectangle
    // [KO] 변환된 사각형 렌더링
      ctx.save();
      ctx.translate(centerX + x, centerY + y);
      ctx.rotate(rotationDeg * DEG_TO_RAD);

      ctx.shadowColor = color;
      ctx.shadowBlur = 22;
      ctx.fillStyle = color;
      ctx.fillRect(-rectW * 0.5, -rectH * 0.5, rectW, rectH);

      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-rectW * 0.5, -rectH * 0.5, rectW, rectH);
      ctx.restore();
    };

    drawFrame();
    return subscribeSceneTransform(drawFrame);
  }, [canvasWidth, canvasHeight]);

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{ width: canvasWidth, height: canvasHeight, display: 'block' }}
      />
    </div>
  );
}
