<!--
  [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
  [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
-->
<script setup lang="ts">
import { computed, onUnmounted, ref, watchEffect } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const canvasRef = ref<HTMLCanvasElement | null>(null);
const frames = ref(0);
let phase = 0;
let frameCount = 0;

const isRunning = computed(() => props.active && props.visible !== false);
const canvasWidth = ref(0);
const canvasHeight = ref(0);

let rafId = 0;

watchEffect((onCleanup) => {
  // [EN] Depend on props.width / props.height and read the actual DOM canvas size
  // [KO] props.width / props.height 변경에 반응해 실제 DOM 캔버스 크기를 직접 측정
  void props.width;
  void props.height;
  const canvas = canvasRef.value;
  if (!canvas) return;
  const widthPx = Math.max(1, canvas.clientWidth);
  const heightPx = Math.max(1, canvas.clientHeight);
  canvasWidth.value = widthPx;
  canvasHeight.value = heightPx;
  const running = isRunning.value;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(widthPx * dpr);
  canvas.height = Math.floor(heightPx * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const drawFrame = () => {
    const midY = heightPx * 0.5;
    const amplitude = Math.max(14, heightPx * 0.24);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0f1218';
    ctx.fillRect(0, 0, widthPx, heightPx);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < widthPx; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, heightPx);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(widthPx, midY);
    ctx.stroke();

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= widthPx; x += 4) {
      const y = midY + Math.sin(x * 0.025 + phase) * amplitude;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= widthPx; x += 4) {
      const y = midY + Math.cos(x * 0.018 - phase * 1.3) * (amplitude * 0.6);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  drawFrame();
  if (!running) return;

  const tick = () => {
    phase += 0.04;
    frameCount += 1;
    drawFrame();
    if ((frameCount & 7) === 0) frames.value = frameCount;
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  onCleanup(() => cancelAnimationFrame(rafId));
});

onUnmounted(() => cancelAnimationFrame(rafId));
</script>

<template>
  <div style="width: 100%; height: 100%; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column">
    <h3 style="margin-top: 0">
      Live HiDPI Canvas —
      <span :style="{ color: isRunning ? '#10b981' : '#f59e0b' }">
        {{ isRunning ? 'RUNNING' : 'PAUSED' }}
      </span>
    </h3>
    <p style="opacity: 0.85; margin: 0 0 12px">
      Viewport: <strong>{{ Math.round(width) }} × {{ Math.round(height) }}px</strong> ·
      Canvas: <strong>{{ canvasWidth }} × {{ canvasHeight }}px</strong> ·
      Frames: <strong>{{ frames }}</strong>
    </p>
    <div style="flex: 1; min-height: 0">
      <canvas
        ref="canvasRef"
        style="
          width: 100%;
          height: 100%;
          display: block;
          border-radius: 6px;
          border: 1px solid var(--rd-border);
        "
      />
    </div>
  </div>
</template>
