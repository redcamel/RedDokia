<!--
  [EN] Nests horizontal (`row`) and vertical (`col`) splits inside `contents` for multi-pane grids.
  [KO] `contents` 내부에 수평(`row`)과 수직(`col`) 분할을 중첩해 다중 분할 그리드를 구성합니다.
-->
<script setup lang="ts">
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
