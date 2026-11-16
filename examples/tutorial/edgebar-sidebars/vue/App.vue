<script setup lang="ts">
/**
 * [EN] Mounts an IDE workspace with peripheral EdgeBar tool sidebars (`leftEdgeBar`, `rightEdgeBar`) in Vue 3.
 * [KO] Vue 3 환경에서 `leftEdgeBar`와 `rightEdgeBar`로 선언한 외곽 툴 윈도우 사이드바를 렌더링합니다.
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
