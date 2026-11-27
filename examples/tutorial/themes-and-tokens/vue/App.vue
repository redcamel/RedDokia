<!--
  [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
  [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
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
    :custom-theme="{ accent: '#6366f1', islandRadius: '10px' }"
  />
</template>
