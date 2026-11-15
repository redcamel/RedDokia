<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Bottom build console panel ('console') displaying live viewport bounds.
    [KO] 실시간 뷰포트 크기를 표시하는 하단 빌드 콘솔 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Build Console</h3>
    <ul>
      <li>Status: 0 errors · 120fps solver active</li>
      <li>Viewport: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
    </ul>
  </div>
</template>
