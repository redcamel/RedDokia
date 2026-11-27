<!--
  [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
  [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
-->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import GlobalActions from './GlobalActions.vue';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :groupActions="GlobalActions"
  />
</template>
