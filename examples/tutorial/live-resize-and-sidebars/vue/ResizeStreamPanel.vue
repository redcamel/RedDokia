<script lang="ts">
let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

/**
 * [EN] Writes 120fps resize stream metrics directly to the bound `<strong ref="spanRef">` without reactive overhead.
 * [KO] 반응형 상태 오버헤드 없이 120fps 리사이즈 지표를 DOM에 직접 기록합니다.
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

defineProps<RedDokiaViewRenderProps>();

const spanRef = ref<HTMLElement | null>(null);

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
  <div style="padding: 20px">
    <h3>Resize Stream</h3>
    <ul>
      <li>
        Live <code>onViewResize</code> stream:
        <strong ref="spanRef" data-rsz-stream>
          Drag any splitter or resize the browser window...
        </strong>
      </li>
      <li>
        Committed center size:
        <strong>{{ Math.round(width) }} × {{ Math.round(height) }} px</strong>
      </li>
      <li>
        <code>responsiveCollapse</code> folds <code>right</code> (&lt;920px)
        then <code>left</code> (&lt;680px)
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.toggleSidePanel('left')">
        Toggle Left Sidebar
      </button>
      <button type="button" @click="controller.toggleSidePanel('right')">
        Toggle Right Sidebar
      </button>
    </div>
  </div>
</template>
