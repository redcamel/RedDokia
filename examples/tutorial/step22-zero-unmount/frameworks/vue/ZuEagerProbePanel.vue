<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
const mountedAt = new Date().toLocaleTimeString();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Eager Probe (eagerMount: true)</strong>
    <div class="rd-panel-mono-card">Mounted immediately at boot in background: {{ mountedAt }}</div>
  </div>
</template>
