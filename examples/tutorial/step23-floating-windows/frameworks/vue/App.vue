<script setup lang="ts">
/**
 * [EN] Mounts the Floating Windows workspace in Vue 3.
 * [KO] Vue 3 환경에서 플로팅 윈도우 분리 및 재도킹 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step23LayoutSchema } from './layoutSchema';
import { step23ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Pure grid mode with floating window controls
    [KO] 플로팅 윈도우 제어 기능이 포함된 그리드 구동
  -->
  <RedDokia
    :views="step23ViewsSchema"
    :defaultLayout="step23LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
