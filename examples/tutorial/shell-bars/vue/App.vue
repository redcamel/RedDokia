<script setup lang="ts">
/**
 * [EN] Mounts the workbench shell with TopBar (`#top-bar-right` theme switcher) and StatusBar (`#status-bar-right` current theme label) in Vue 3.
 * [KO] Vue 3 환경에서 상단바 우측(`#top-bar-right`)에 테마 변경 버튼을, 하단 상태바 우측(`#status-bar-right`)에 현재 테마 텍스트를 표시합니다.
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
    title="RedDokia Studio"
    logoText="RD"
  >
    <template #top-bar-right="{ controller }">
      <button
        type="button"
        @click="
          controller.setTheme(
            controller.getLayoutState().themeId === 'dark' ? 'light' : 'dark'
          )
        "
      >
        Switch to
        {{
          controller.getLayoutState().themeId === 'dark' ? 'Light' : 'Dark'
        }}
        Theme
      </button>
    </template>

    <template #status-bar-right="{ controller }">
      <span>Theme: {{ controller.getLayoutState().themeId }}</span>
    </template>
  </RedDokia>
</template>
