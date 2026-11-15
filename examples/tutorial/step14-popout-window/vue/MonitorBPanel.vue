<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Monitor B · Secondary Feed</strong>
    <div class="rd-panel-body">
      Included when
      <code class="rd-panel-inline-code">popoutGroup('right')</code>
      launches a multi-tab OS popout window.
    </div>
  </div>
</template>
