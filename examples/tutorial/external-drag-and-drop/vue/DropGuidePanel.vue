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
  <div style="padding: 20px">
    <h3>Pointer Drag Guide</h3>
    <p>
      Grab <strong>Chart Widget</strong> in the top bar and drop onto any
      docking zone preview (center, left, right, top, or bottom).
    </p>
    <p>
      Dropped tabs: <strong>{{ runtimeCount }}</strong>
    </p>
  </div>
</template>
