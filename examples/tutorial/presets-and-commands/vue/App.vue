<script setup lang="ts">
/**
 * [EN] Mounts the Runtime Layout Switching (`setLayout` & `resetLayout`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 런타임 레이아웃 스키마 전환(`setLayout` 및 `resetLayout`) 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia :views="viewsSchema" :layout="layoutSchema" />
</template>
