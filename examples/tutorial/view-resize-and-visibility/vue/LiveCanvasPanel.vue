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
const canvasWidth = computed(() => Math.max(120, Math.floor(props.width - 40)));
const canvasHeight = computed(() => Math.max(120, Math.floor(props.height - 130)));

let rafId = 0;

watchEffect((onCleanup) => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const widthPx = canvasWidth.value;
  const heightPx = canvasHeight.value;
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
  <div style="padding: 20px">
    <h3 style="margin-top: 0">
      Live HiDPI Canvas —
      <span :style="{ color: isRunning ? '#10b981' : '#f59e0b' }">
        {{ isRunning ? 'RUNNING' : 'PAUSED' }}
      </span>
    </h3>
    <p style="font-size: 13px; opacity: 0.85; margin: 0 0 12px">
      Viewport: <strong>{{ Math.round(width) }} × {{ Math.round(height) }}px</strong> ·
      Canvas: <strong>{{ canvasWidth }} × {{ canvasHeight }}px</strong> ·
      Frames: <strong>{{ frames }}</strong>
    </p>
    <canvas
      ref="canvasRef"
      :style="{
        width: `${canvasWidth}px`,
        height: `${canvasHeight}px`,
        display: 'block',
        borderRadius: '6px',
        border: '1px solid var(--rd-border)',
      }"
    />
  </div>
</template>
