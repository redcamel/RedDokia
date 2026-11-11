<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` prop via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 가로 크기(`width`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">snap: true · min: 180px</span>
      <div class="rd-panel-hero rd-panel-hero--teal">{{ Math.round(width) }}px</div>
      <p class="rd-panel-body" style="margin-top: 8px">
        Drag sash right past 180px threshold to auto-snap collapse into the right EdgeBar.
      </p>
    </div>
  </div>
</template>
