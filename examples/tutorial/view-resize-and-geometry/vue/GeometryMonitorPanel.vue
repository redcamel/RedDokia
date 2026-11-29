<!--
  [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
  [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const entries = computed(() => Object.entries(props.geometry.viewRects));
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">Geometry Monitor</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      Inspect solved rects from <code>geometry.viewRects</code> alongside
      <code>RedDokiaViewRenderProps</code> (<code>width</code>,
      <code>height</code>, <code>active</code>, <code>visible</code>) — this
      panel is
      <strong>{{ Math.round(width) }} × {{ Math.round(height) }}px</strong>.
    </p>
    <ul style="margin: 0 0 10px; padding-left: 18px">
      <li v-for="[viewId, viewRect] in entries" :key="viewId">
        <code>{{ viewId }}</code>: {{ Math.round(viewRect.width) }} ×
        {{ Math.round(viewRect.height) }}px ({{ viewRect.visible ? 'visible' : 'hidden' }})
      </li>
    </ul>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try dragging the center sash or switching tabs to watch
      <code>geometry.viewRects</code> and the external
      <code>onViewResize</code> bar update in sync.
    </p>
  </div>
</template>
