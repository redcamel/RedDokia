<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">{{ viewSpec?.title ?? viewId }}</strong>
    <div class="rd-panel-mono-card">
      {{ Math.round(width) }} × {{ Math.round(height) }} px
    </div>
    <div class="rd-panel-body">
      {{
        viewId === 'left-sidebar'
          ? 'Auto-collapses when viewport width drops below 680px.'
          : 'Auto-collapses first when viewport width drops below 920px.'
      }}
    </div>
  </div>
</template>
