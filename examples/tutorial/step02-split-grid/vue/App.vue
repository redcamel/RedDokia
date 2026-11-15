<script setup lang="ts">
/**
 * [EN] Mounts a 2×2 multi-split grid with a 4-way center (+) resize intersection in Vue 3.
 * [KO] Vue 3 환경에서 2×2 다중 분할 그리드와 정중앙 십자(+) 4방향 동시 리사이즈를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step02LayoutSchema } from '../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step02ViewsSchema"
    :layout="step02LayoutSchema"
  />
</template>
