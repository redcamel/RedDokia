<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :showTopBar="true"
    :showStatusBar="true"
    defaultThemeId="dark"
    :customTheme="{ accent: '#6366f1', islandRadius: '10px' }"
    locale="ko"
    :localeStrings="{
      searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...',
    }"
  />
</template>
