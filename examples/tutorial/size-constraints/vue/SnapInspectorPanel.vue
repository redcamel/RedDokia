<!--
  [EN] Third group configured with `snap: true`, `size: 240`, `minSize: 180`, `maxSize: 360`. Uses `width` and `height` props to display live solved pixel dimensions.
  [KO] `snap: true`, `size: 240`, `minSize: 180`, `maxSize: 360`이 설정된 스냅 접기 그룹입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Snap Collapse Group</h3>
    <ul>
      <li>
        Current size:
        <strong>
          {{ Math.round(props.width) }} × {{ Math.round(props.height) }}px
        </strong>
      </li>
      <li>snap: true (bounds: 180px ~ 360px) — drag past 180px toward the edge (under 90px) to snap shut</li>
    </ul>
  </div>
</template>
