<script setup lang="ts">
/**
 * [EN] Mounts a workspace combining `renderEmptyContents` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) in Vue 3.
 * [KO] Vue 3 환경에서 `renderEmptyContents` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia :views="viewsSchema" :layout="layoutSchema" />
</template>
