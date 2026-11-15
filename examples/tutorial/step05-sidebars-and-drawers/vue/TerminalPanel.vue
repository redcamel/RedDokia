<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-mono-card">
      <div style="color: var(--rd-color-success); font-weight: 600">
        $ reddokia dev --port 5173 (bottom push slot)
      </div>
      <div style="margin-top: 4px; color: var(--rd-text-muted)">
        Terminal viewport: {{ Math.round(width) }} × {{ Math.round(height) }}px
      </div>
    </div>
  </div>
</template>
