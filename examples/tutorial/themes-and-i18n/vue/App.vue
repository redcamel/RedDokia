<script setup lang="ts">
/**
 * [EN] Mounts the Themes (`customTheme`) & i18n Localization (`locale`, `localeStrings`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 테마(`customTheme`)와 다국어(`locale`, `localeStrings`) 워크스페이스를 렌더링합니다.
 */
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
