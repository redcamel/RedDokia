<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSchema?.title ?? viewId }}</h3>
    <p>
      Close all tabs in this <code>contents</code> group to trigger
      <code>renderEmptyContents</code>.
    </p>
    <button type="button" @click="controller.closeAllViews()">
      Close All Tabs
    </button>
  </div>
</template>
