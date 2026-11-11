<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `height` via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 높이(`height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Bottom Console</strong>
    <div class="rd-panel-mono-card">
      Auto-hides height &lt; 480px ({{ Math.round(height) }}px)
    </div>
  </div>
</template>
