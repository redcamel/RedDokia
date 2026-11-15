<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Debugger panel ('debugger') showing frame timing and panel bounds.
    [KO] 프레임 타이밍 및 패널 영역 크기를 표시하는 디버거 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Debugger</h3>
    <ul>
      <li>frameDelta: 8.33ms</li>
      <li>Bounds: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
    </ul>
  </div>
</template>
