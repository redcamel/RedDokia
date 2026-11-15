<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row">
      <strong class="rd-panel-subheading">{{ viewSpec?.title ?? viewId }}</strong>
      <span class="rd-panel-badge">{{ groupId }}</span>
    </div>
    <div class="rd-panel-body">
      Drag this tab, resize splitters, or click below to record a layout snapshot in the Undo stack:
    </div>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        @click="groupId && controller.splitGroup(groupId, 'vertical')"
      >
        Split Vertical
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.moveActiveViewToAdjacentGroup('right')"
      >
        Move Tab Right →
      </button>
    </div>
  </div>
</template>
