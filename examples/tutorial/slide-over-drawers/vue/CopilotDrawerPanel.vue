<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Right slide-over drawer panel ('copilot-drawer') configured via `drawer: true`.
    [KO] `drawer: true` 설정으로 중앙 뷰포트를 리사이즈하지 않고 서랍처럼 열리는 오버레이 드로어 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Copilot Drawer</h3>
    <ul>
      <li>Slot: <code>right-top</code> (<code>drawer: true</code>)</li>
      <li>Size: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
      <li>Slides over the workspace without shrinking the center editor</li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.toggleEdgeSlot('right-top')">
        Close Drawer
      </button>
      <button
        type="button"
        @click="controller.toggleEdgeSlotDrawer('right-top')"
      >
        Switch Mode (Drawer ↔ Docked)
      </button>
    </div>
  </div>
</template>
