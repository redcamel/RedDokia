<script lang="ts">
let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

/**
 * [EN] Writes 120fps resize stream metrics directly to the bound `<span ref="streamSpanEl">` without reactive overhead.
 * [KO] 반응형 상태 오버헤드 없이 120fps 리사이즈 스트림 지표를 `<span ref="streamSpanEl">`에 직접 기록합니다.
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
</script>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const spanRef = ref<HTMLSpanElement | null>(null);

onMounted(() => {
  streamSpanEl = spanRef.value;
});

onUnmounted(() => {
  if (streamSpanEl === spanRef.value) {
    streamSpanEl = null;
  }
});
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 30 · 120fps Direct-DOM Resize &amp; A11y
    </div>
    <div class="rd-panel-mono-card">
      Live <code class="rd-panel-inline-code">onViewResize</code> DOM Stream:<br />
      <span
        ref="spanRef"
        data-rsz-stream
        style="color: var(--rd-accent); font-weight: 700; font-size: 13px"
      >
        Drag any sash or use keyboard arrows...
      </span>
    </div>
    <div class="rd-panel-body">
      Updates
      <code class="rd-panel-inline-code">HTMLSpanElement.textContent</code>
      directly without reactive state overhead (0 heap re-renders during drag).
      Committed size:
      <strong>{{ Math.round(width) }} × {{ Math.round(height) }} px</strong>.
    </div>
  </div>
</template>
