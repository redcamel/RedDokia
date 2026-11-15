<script setup lang="ts">
/**
 * [EN] Mounts a 2×2 quad grid in Vue 3 with 2D center intersection (+) resizing.
 * [KO] Vue 3에서 중앙 십자(+) 교차점으로 4개 패널을 동시에 조절하는 2×2 4분할 그리드를 렌더링합니다.
 */
import { RedDokiaGrid } from 'reddokia/vue';
import { step03LayoutSchema } from './layoutSchema';
import { step03ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokiaGrid
    :views="step03ViewsSchema"
    :defaultLayout="step03LayoutSchema"
  />
</template>
