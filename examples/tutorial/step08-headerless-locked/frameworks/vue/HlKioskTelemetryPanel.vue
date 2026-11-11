<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width`, `height`, and `geometry` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)와 지오메트리(`geometry`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between rd-panel-root--alt">
    <div class="rd-panel-row-between">
      <span class="rd-panel-badge rd-panel-badge--success">● KIOSK TELEMETRY FEED</span>
      <span class="rd-panel-badge rd-panel-badge--warning">
        {{ geometry.groupRects['hl-kiosk-group']?.node?.locked ? 'LOCKED' : 'UNLOCKED' }}
      </span>
    </div>
    <div>
      <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
      <p class="rd-panel-body" style="margin-top: 6px">
        100% full-bleed viewport height with
        <code class="rd-panel-inline-code">showHeader: false</code>.
      </p>
    </div>
  </div>
</template>
