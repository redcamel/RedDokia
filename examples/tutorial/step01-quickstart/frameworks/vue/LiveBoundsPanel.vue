<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-col">
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span>
      </div>
      <div class="rd-panel-card">
        <div class="rd-panel-viewport-label">Viewport Bounds</div>
        <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
        <div class="rd-panel-mono-meta rd-panel-mono-meta--offset">
          view: {{ viewId }} · group: {{ groupId ?? 'floating' }}
        </div>
      </div>
    </div>
    <div>
      <button type="button" class="rd-panel-btn" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
  </div>
</template>
