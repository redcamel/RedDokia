<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const siblingId = computed(() =>
  props.viewId === 'editor-a' ? 'editor-b' : 'editor-a'
);
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSpec?.title ?? viewId }}</h3>
    <ul>
      <li>
        Stacked in <code>center: ['editor-a', 'editor-b']</code> ({{
          Math.round(width)
        }}
        × {{ Math.round(height) }}px)
      </li>
      <li>
        Drag any tab header onto another tab bar to merge or reorder tabs
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.activateView(siblingId)">
        Switch to {{ siblingId === 'editor-a' ? 'Editor A' : 'Editor B' }}
      </button>
      <button type="button" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
  </div>
</template>
