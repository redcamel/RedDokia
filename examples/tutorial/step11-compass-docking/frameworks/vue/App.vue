<script setup lang="ts">
/**
 * [EN] Mounts the 5-Zone Compass Docking & Root-Edge Split workspace in Vue 3.
 * [KO] Vue 3 환경에서 5-Zone 나침반 도킹 및 루트 외곽 분할 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step11LayoutSchema } from './layoutSchema';
import { step11ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] 2-group workspace for testing 5-zone Compass Docking and Root-Edge drop targets
    [KO] 5-Zone 나침반 도킹 및 루트 외곽 분할 드롭을 테스트하기 위한 2그룹 워크스페이스
  -->
  <RedDokia
    :views="step11ViewsSchema"
    :defaultLayout="step11LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
