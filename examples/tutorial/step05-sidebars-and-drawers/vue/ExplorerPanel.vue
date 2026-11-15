<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">
          PUSH SIDEBAR · left-top
        </span>
      </div>
      <h4 class="rd-panel-title rd-panel-title--spaced">
        Explorer ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </h4>
      <p class="rd-panel-body">
        Collapsing or expanding this sidebar via the left EdgeBar rail resizes the main editor grid.
      </p>
    </div>
  </div>
</template>
