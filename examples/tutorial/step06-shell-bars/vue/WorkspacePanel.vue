<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Left workspace sidebar panel ('workspace') synchronized with the TopBar View menu and EdgeBar rail.
    [KO] 상단 TopBar View 메뉴, 좌측 EdgeBar 레일, 하단 StatusBar 카운터와 연동되는 사이드바 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Workspace</h3>
    <ul>
      <li>Size: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
      <li>Synced with TopBar View menu, EdgeBar rail, and StatusBar</li>
    </ul>
    <button type="button" @click="controller.toggleLeftColumn()">
      Hide Sidebar
    </button>
  </div>
</template>
