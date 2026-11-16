<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Inspector</h3>
    <ul>
      <li>
        Slot: <code>right</code> ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </li>
      <li>
        Configured via <code>right: { views: ['inspector'], size: 220 }</code>
      </li>
    </ul>
  </div>
</template>
