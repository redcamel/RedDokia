<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Right-top EdgeBar tool window ('inspector') registered in `rightTopEdgeBar`.
    [KO] `rightTopEdgeBar`에 등록되어 우측 아이콘 레일과 연동되는 인스펙터 툴 윈도우입니다.
  -->
  <div style="padding: 20px">
    <h3>Inspector</h3>
    <ul>
      <li>Slot: <code>rightTopEdgeBar</code></li>
      <li>Size: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
      <li>Drag EdgeBar items across left and right EdgeBar rails to reorganize</li>
    </ul>
  </div>
</template>
