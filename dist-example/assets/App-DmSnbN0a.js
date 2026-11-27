var e=`<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
<\/script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    locale="ko"
    :locale-strings="{ closeTabTooltip: '탭 닫기 (Custom)' }"
  />
</template>
`;export{e as default};