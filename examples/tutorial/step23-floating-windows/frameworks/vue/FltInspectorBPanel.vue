<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Inspector B · Telemetry</strong>
    <div
      style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px; line-height: 1.65; font-variant-numeric: tabular-nums; color: var(--rd-text-muted);"
    >
      Viewport: <strong style="color: var(--rd-text-main)">{{ Math.round(width) }} × {{ Math.round(height) }} px</strong>
    </div>
  </div>
</template>
