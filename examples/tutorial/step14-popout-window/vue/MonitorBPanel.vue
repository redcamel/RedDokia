<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Monitor B · Secondary Feed</h3>
    <ul>
      <li>
        Included when <code>popoutGroup('right')</code> launches a multi-tab OS
        popout window
      </li>
    </ul>
  </div>
</template>
