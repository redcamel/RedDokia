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
      <div style="color: var(--rd-color-warning); font-weight: 600">● Watch Inspector</div>
      <!--
        [EN] Live debugger panel bounds updated on preset switch
        [KO] 프리셋 전환 시 실시간으로 갱신되는 디버거 패널 크기
      -->
      <div style="margin-top: 4px; color: var(--rd-text-muted)">
        frameDelta: 8.33ms · bounds: {{ Math.round(width) }} × {{ Math.round(height) }}px
      </div>
    </div>
  </div>
</template>
