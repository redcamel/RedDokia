<script setup lang="ts">
/**
 * [EN] Demonstrates tear-off floating windows (`floatView` / `Alt + Drag`), native pop-out windows (`popoutFavicon`), and zero-unmount state preservation in Vue 3.
 * [KO] Vue 3에서 플로팅 창 분리(`floatView` / `Alt + 드래그`), 네이티브 팝아웃 창(`popoutFavicon`) 및 Zero-Unmount 컴포넌트 상태 보존을 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema, popoutFavicon } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <!-- [EN] Pass `popoutFavicon` to customize the OS pop-out browser window favicon -->
  <!-- [KO] `popoutFavicon`으로 OS 팝아웃 브라우저 창의 파비콘을 지정합니다 -->
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :popout-favicon="popoutFavicon"
  />
</template>
