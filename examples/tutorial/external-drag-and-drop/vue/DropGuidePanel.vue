<!--
  [EN] Sidebar guide summarizing pointer-based `startExternalDrag()` docking and active dropped tab count.
  [KO] 포인터 기반 `startExternalDrag()` 도킹 방법과 생성된 탭 개수를 표시하는 사이드바 패널입니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const runtimeCount = computed(
  () => Object.keys(props.layoutState.runtimeViews ?? {}).length
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">Pointer Drag Guide</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      The top bar triggers <code>controller.startExternalDrag()</code> on
      pointer down to dock new tabs into <code>layoutState.runtimeViews</code>.
      Dropped tabs: <strong>{{ runtimeCount }}</strong>.
    </p>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try grabbing <strong>Chart Widget</strong> in the top bar and dropping
      onto any docking zone preview (center, left, right, top, or bottom).
    </p>
  </div>
</template>
