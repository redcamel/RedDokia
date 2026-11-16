<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Right EdgeBar tool window ('inspector') pinned to the `right-top` EdgeSlot.
    [KO] `rightEdgeBar`에 등록되어 우측 아이콘 레일과 연동되는 인스펙터 툴 윈도우입니다.
  -->
  <div style="padding: 20px">
    <h3>Inspector</h3>
    <ul>
      <li>Slot: <code>right-top</code> (<code>rightEdgeBar</code>)</li>
      <li>Size: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
      <li>Locked against external tab drag-and-drop merging</li>
    </ul>
  </div>
</template>
