<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width` and `height` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Sandbox B</strong>
    <div
      style="padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;font-variant-numeric:tabular-nums;color:var(--rd-text-muted);"
    >
      Bounds:
      <strong style="color: var(--rd-text-main)">
        {{ Math.round(width) }} × {{ Math.round(height) }} px
      </strong>
    </div>
  </div>
</template>
