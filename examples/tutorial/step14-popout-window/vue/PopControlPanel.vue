<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();
const popoutIds = computed(() => {
  void props.layoutState;
  return props.controller.getPopoutViewIds();
});
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 14 · Multi-Monitor Popout Window
    </div>
    <div class="rd-panel-body">
      Detach tabs or groups into native OS browser windows via
      <code class="rd-panel-inline-code">window.open</code> while preserving component state:
    </div>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      @click="controller.popoutView('monitor-a', { width: 540, height: 380 })"
    >
      popoutView('monitor-a', { width: 540, height: 380 })
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      @click="controller.popoutGroup('right', { width: 620, height: 420 })"
    >
      popoutGroup('right', { width: 620, height: 420 })
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      @click="controller.dockBackPopoutView('monitor-a')"
    >
      dockBackPopoutView('monitor-a')
    </button>
    <div class="rd-panel-mono-card">
      Popped-out views: [{{ popoutIds.length > 0 ? popoutIds.join(', ') : 'none' }}]
    </div>
  </div>
</template>
