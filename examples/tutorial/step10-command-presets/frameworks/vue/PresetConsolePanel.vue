<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-mono-card">
      <div style="color: var(--rd-color-success); font-weight: 600">
        [build] 0 errors · 120fps solver active
      </div>
      <!--
        [EN] Live console viewport size updated on split resize or preset switch
        [KO] 분할 리사이즈 및 프리셋 전환 시 갱신되는 콘솔 뷰포트 크기
      -->
      <div style="margin-top: 4px; color: var(--rd-text-muted)">
        Console viewport: {{ Math.round(width) }} × {{ Math.round(height) }}px
      </div>
    </div>
  </div>
</template>
