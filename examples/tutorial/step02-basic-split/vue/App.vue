<script setup lang="ts">
/**
 * [EN] Mounts a horizontal (`row`) and vertical (`col`) split grid in Vue 3.
 * [KO] Vue 3에서 가로(`row`)와 세로(`col`) 분할을 조합한 워크스페이스를 렌더링합니다.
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
