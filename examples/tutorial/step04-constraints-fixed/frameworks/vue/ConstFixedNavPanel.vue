<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">fixed: true · 170–320px</span>
      <div class="rd-panel-hero rd-panel-hero--warning">{{ Math.round(width) }}px</div>
      <p class="rd-panel-body" style="margin-top: 8px">
        Holds pixel width when outer container resizes. Height: {{ Math.round(height) }}px.
      </p>
    </div>
  </div>
</template>
