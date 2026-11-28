<!--
  [EN] Registers named custom themes (`ocean`, `warmPaper`) with `base` inheritance and per-theme overrides for `dark`/`light`, cascading over shared `themeTokens`.
  [KO] `base` 상속 기반 커스텀 테마(`ocean`, `warmPaper`)와 내장 `dark`/`light` 개별 오버라이드를 `themes`에 등록하고, 공통 `themeTokens`와의 우선순위를 시연합니다.
-->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const themeTokens = {
  islandRadius: '10px',
};

const themes = {
  dark: { accent: '#818cf8' },
  light: { accent: '#4f46e5' },
  ocean: {
    base: 'dark' as const,
    islandRadius: '16px',
    shellBg: '#07131f',
    panelBg: '#0c1f33',
    contentsBg: '#0a1929',
    groupHeaderBg: '#102840',
    accent: '#38bdf8',
    border: '#1e3a5f',
  },
  warmPaper: {
    base: 'light' as const,
    islandRadius: '6px',
    shellBg: '#f5efe6',
    panelBg: '#fbf8f3',
    contentsBg: '#fffdf9',
    groupHeaderBg: '#efe7da',
    accent: '#b45309',
    border: '#dfd3c3',
  },
};
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :theme-tokens="themeTokens"
    :themes="themes"
  />
</template>
