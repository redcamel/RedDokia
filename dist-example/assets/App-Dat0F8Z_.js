var e=`<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import GroupActions from './GroupActions.vue';
import { viewsSchema } from './viewsSchema';
<\/script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :renderGroupActions="GroupActions"
  />
</template>
`;export{e as default};