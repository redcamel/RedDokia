<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-col">
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span>
      </div>
      <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
      <p class="rd-panel-body">
        Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.
      </p>
    </div>
    <div class="rd-panel-row-between">
      <code class="rd-panel-code-readout">{{ Math.round(width) }} × {{ Math.round(height) }}px</code>
      <button type="button" class="rd-panel-btn" @click="controller.equalizeSplit('qs-root')">
        Equalize 50:50
      </button>
    </div>
  </div>
</template>
