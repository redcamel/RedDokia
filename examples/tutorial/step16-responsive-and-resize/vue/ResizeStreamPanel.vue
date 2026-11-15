<script lang="ts">
let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

/**
 * [EN] Writes 120fps resize stream metrics directly to the bound `<span ref="spanRef">` without reactive overhead.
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
import '../../panelStyles.css';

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
      Step 16 · Responsive Collapse &amp; Live Resize
    </div>
    <div class="rd-panel-mono-card">
      Live <code class="rd-panel-inline-code">onViewResize</code> Stream:<br />
      <span
        ref="spanRef"
        data-rsz-stream
        style="color: var(--rd-accent); font-weight: 700; font-size: 13px"
      >
        Drag any splitter or resize the browser window...
      </span>
    </div>
    <ul class="rd-panel-list">
      <li>
        Committed center size:
        <strong>{{ Math.round(width) }} × {{ Math.round(height) }} px</strong>
      </li>
      <li>
        <code class="rd-panel-inline-code">rightCollapseWidth: 920</code> —
        Right sidebar folds first below 920px
      </li>
      <li>
        <code class="rd-panel-inline-code">leftCollapseWidth: 680</code> — Left
        sidebar folds below 680px
      </li>
    </ul>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleLeftColumn()"
      >
        Toggle Left Sidebar
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleRightColumn()"
      >
        Toggle Right Sidebar
      </button>
    </div>
  </div>
</template>
