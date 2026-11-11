<script setup lang="ts">
/**
 * [EN] Mounts the Pinned Tabs & Horizontal Wheel-Scroll Tab Strip workspace in Vue 3.
 * [KO] Vue 3 환경에서 고정 탭(Pinned Tabs) 및 가로 휠 스크롤 탭바 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step14LayoutSchema } from './layoutSchema';
import { step14ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] 8 tabs in a single group demonstrating left-anchored pinned tabs and wheel scrolling
    [KO] 단일 그룹 내 8개 탭을 통해 좌측 고정 탭 및 마우스 휠 가로 스크롤 시연
  -->
  <RedDokia
    :views="step14ViewsSchema"
    :defaultLayout="step14LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
