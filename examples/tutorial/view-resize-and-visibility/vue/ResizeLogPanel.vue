<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const entries = computed(() => Object.entries(props.geometry.viewRects));
</script>

<template>
  <div style="padding: 20px">
    <h3>Geometry Monitor</h3>
    <p style="font-size: 13px; opacity: 0.85">
      Drag the divider between groups to inspect real-time
      <code>width</code> / <code>height</code> updates and
      <code>onViewResize</code> callbacks.
    </p>
    <ul>
      <li>
        This panel:
        <strong>{{ Math.round(width) }} × {{ Math.round(height) }}px</strong>
      </li>
      <li v-for="[id, v] in entries" :key="id">
        <code>{{ id }}</code>: {{ Math.round(v.width) }} ×
        {{ Math.round(v.height) }}px ({{ v.visible ? 'visible' : 'hidden' }})
      </li>
    </ul>
  </div>
</template>
