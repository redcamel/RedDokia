<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { step01LayoutSchema } from './layoutSchema';
import { step01ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step01ViewsSchema"
    :defaultLayout="step01LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
