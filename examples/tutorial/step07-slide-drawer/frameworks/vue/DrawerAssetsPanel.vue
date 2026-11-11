<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 폭(`width`)과 제어 API(`controller`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">
          SLIDE-OVER · left-top ({{ Math.round(width) }}px)
        </span>
      </div>
      <p class="rd-panel-body" style="margin-top: 10px">
        Floats above CenterStage without resizing WebGPU/Canvas viewports underneath.
      </p>
    </div>
    <div>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleEdgeSlotDrawer('left-top')"
      >
        Switch Dock / Drawer Mode
      </button>
    </div>
  </div>
</template>
