<script setup lang="ts">
/**
 * [EN] Mounts the RedDokia Vue 3 workspace using `step01ViewsSchema` and `step01LayoutSchema`.
 * [KO] Vue 3 환경에서 뷰 레지스트리(`views`)와 초기 레이아웃(`defaultLayout`)을 연결하여 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step01LayoutSchema } from './layoutSchema';
import { step01ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Pure grid mode (outer chrome bars hidden)
    [KO] 순수 그리드 모드 (외곽 상단바·상태바·엣지바 숨김)
  -->
  <RedDokia
    :views="step01ViewsSchema"
    :defaultLayout="step01LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
