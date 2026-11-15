<script setup lang="ts">
/**
 * [EN] Mounts the Step 14 Multi-Monitor OS Browser Window Popout workspace in Vue 3.
 * [KO] Vue 3 환경에서 탭 또는 그룹을 독립 OS 브라우저 창으로 분리(`popoutView`, `popoutGroup`)하고 복귀합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step14LayoutSchema } from '../layoutSchema';
import { step14ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step14ViewsSchema"
    :layout="step14LayoutSchema"
  />
</template>
