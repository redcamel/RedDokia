<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia :views="viewsSchema" :layout="layoutSchema" />
  </div>
</template>
