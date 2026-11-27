var e=`<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
<\/script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :custom-theme="{ accent: '#6366f1', islandRadius: '10px' }"
  />
</template>
`;export{e as default};