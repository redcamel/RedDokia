<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Console</h3>
    <ul>
      <li>
        Slot: <code>bottom</code> ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </li>
      <li>
        Grouped with <code>Problems</code> inside
        <code>bottom: { views: ['console', 'problems'], activeViewId: 'problems' }</code>
      </li>
    </ul>
    <button type="button" @click="controller.activateView('problems')">
      Switch to Problems Tab
    </button>
  </div>
</template>
