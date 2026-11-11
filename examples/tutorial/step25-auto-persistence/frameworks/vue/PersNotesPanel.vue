<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Scratchpad</strong>
    <div class="rd-panel-mono-card">
      Current Bounds: {{ Math.round(width) }} × {{ Math.round(height) }} px
    </div>
  </div>
</template>
