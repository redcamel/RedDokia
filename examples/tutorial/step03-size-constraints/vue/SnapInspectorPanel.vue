<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Right sidebar configured with `snap: true`, `minSize: 180`, and `maxSize: 360`.
    [KO] `snap: true`, `minSize: 180`, `maxSize: 360`이 설정된 우측 스냅 사이드바입니다.
  -->
  <div style="padding: 20px">
    <h3>Snap Inspector ({{ Math.round(width) }}px)</h3>
    <p>
      Configured with <code>snap: true</code>, <code>minSize: 180</code>, and
      <code>maxSize: 360</code>. Drag the divider past half of
      <code>minSize</code> (90px) to snap it shut.
    </p>
  </div>
</template>
