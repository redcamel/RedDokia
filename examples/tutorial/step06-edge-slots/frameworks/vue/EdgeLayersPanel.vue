<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width`, `height`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">edgeSlot: 'right-bottom'</span>
      </div>
      <div class="rd-panel-title" style="margin-top: 8px; font-family: var(--rd-font-mono)">
        {{ Math.round(width) }} × {{ Math.round(height) }}px
      </div>
    </div>
    <div>
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        @click="controller.toggleEdgeSlot('right-bottom')"
      >
        Collapse right-bottom
      </button>
    </div>
  </div>
</template>
