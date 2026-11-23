<script setup lang="ts">
/**
 * [EN] Mounts the Italic Preview Tab (`preview: true`) & Runtime Tab Title Update (`updateView`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 이탤릭 프리뷰 탭(`preview: true`) 승격 및 `updateView()`를 통한 탭 제목 변경 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia :views="viewsSchema" :layout="layoutSchema" />
</template>
