<script setup lang="ts">
/**
 * [EN] Mounts an IDE workspace comparing a docked sidebar (`leftTopEdgeBar`) with a Slide-Over Drawer (`drawer: true`) in Vue 3.
 * [KO] Vue 3 환경에서 고정 그리드 사이드바(`leftTopEdgeBar`)와 슬라이드 오버 드로어(`drawer: true`)를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
  />
</template>
