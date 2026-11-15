<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSpec?.title ?? viewId }}</h3>
    <ul>
      <li>
        Size:
        <strong>{{ Math.round(width) }} × {{ Math.round(height) }} px</strong>
      </li>
      <li v-if="viewId === 'left-sidebar'">
        Auto-collapses when viewport width drops below <code>680px</code>
      </li>
      <li v-else>
        Auto-collapses first when viewport width drops below <code>920px</code>
      </li>
    </ul>
  </div>
</template>
