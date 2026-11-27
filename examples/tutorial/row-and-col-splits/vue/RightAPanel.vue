<!--
  [EN] Left pane in the right horizontal split. Reads `groupId` to show which split group currently hosts this tab.
  [KO] 우측 수평 분할(row)의 좌측 패널입니다. `groupId`를 읽어 현재 이 탭이 속한 분할 그룹 ID를 실시간 표시합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Left-Right A (row)</h3>
    <ul>
      <li>Host group: <code>groupId: {{ props.groupId }}</code></li>
      <li>Placed side-by-side in the right row branch</li>
    </ul>
  </div>
</template>
