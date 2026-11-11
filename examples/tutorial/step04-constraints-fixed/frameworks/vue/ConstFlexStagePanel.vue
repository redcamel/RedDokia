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
      <span class="rd-panel-badge rd-panel-badge--teal">centerStage · minSize: 260px</span>
      <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
      <p class="rd-panel-body" style="margin-top: 8px">
        Switch container width presets above to watch Fixed Nav lock at 220px while this stage absorbs the delta.
      </p>
    </div>
    <div>
      <button type="button" class="rd-panel-btn" @click="controller.resetLayout()">
        Reset Constraints
      </button>
    </div>
  </div>
</template>
