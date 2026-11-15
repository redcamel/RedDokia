<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Dock Target Column</strong>
    <div class="rd-panel-body">
      Drag <code class="rd-panel-inline-code">Stateful Counter &amp; Input</code> here or detach this entire right column into a floating window:
    </div>
    <button
      type="button"
      class="rd-panel-btn"
      @click="
        controller.floatView('dock-target', {
          left: 140,
          top: 90,
          width: 300,
          height: 200,
        })
      "
    >
      Float "Dock Target"
    </button>
  </div>
</template>
