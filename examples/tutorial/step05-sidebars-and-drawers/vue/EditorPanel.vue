<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Center editor panel ('editor') comparing push sidebars (`left-top`, `bottom`) against slide-over drawers (`right-top`).
    [KO] 일반 분할 사이드바(`left-top`, `bottom`)와 슬라이드 오버 드로어(`right-top`)의 동작 차이를 비교·제어하는 중앙 에디터 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Workspace.tsx ({{ Math.round(width) }} × {{ Math.round(height) }}px)</h3>
    <ul>
      <li>
        <strong>Push Sidebars</strong> (<code>left-top</code>,
        <code>bottom</code>): resize the center grid when toggled
      </li>
      <li>
        <strong>Slide-Over Drawer</strong> (<code>edgeDrawerSlots=['right-top']</code>):
        floats over the workspace without resizing the editor
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.toggleEdgeSlot('left-top')">
        Toggle Left Sidebar
      </button>
      <button type="button" @click="controller.toggleEdgeSlot('bottom')">
        Toggle Bottom Terminal
      </button>
      <button type="button" @click="controller.toggleEdgeSlotDrawer('right-top')">
        Toggle Right AI Drawer
      </button>
    </div>
  </div>
</template>
