<script setup lang="ts">
/**
 * [EN] Mounts an IDE workspace combining EdgeBar push sidebars (`left`, `bottom`) and a Slide-Over Drawer (`right-top`) in Vue 3.
 * [KO] Vue 3 환경에서 EdgeBar 화면 분할 사이드바(`left`, `bottom`)와 오버레이 슬라이드 드로어(`right-top`)를 함께 사용하는 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :showEdgeBars="true"
    :edgeDrawerSlots="['right-top']"
  />
</template>
