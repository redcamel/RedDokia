<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Problems</h3>
    <ul>
      <li>
        Selected initially via <code>activeViewId: 'problems'</code> in the
        <code>bottom</code> group ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </li>
      <li>
        Without <code>activeViewId</code>, the first view in <code>views</code> is
        selected by default
      </li>
    </ul>
    <button type="button" @click="controller.activateView('console')">
      Switch to Console Tab
    </button>
  </div>
</template>
