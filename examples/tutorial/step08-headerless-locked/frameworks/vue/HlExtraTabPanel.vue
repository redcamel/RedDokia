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
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">DRAG TEST TAB</span>
      </div>
      <h4 class="rd-panel-title rd-panel-title--spaced">Draggable Test View</h4>
      <p class="rd-panel-body">
        Drag this tab header over the right Kiosk group ({{ Math.round(width) }} × {{ Math.round(height) }}px)
        to test lock protection.
      </p>
    </div>
  </div>
</template>
