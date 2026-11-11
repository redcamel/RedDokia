<script setup lang="ts">
/**
 * [EN] Mounts the 2×2 quad grid with 2D corner intersection resize in Vue 3.
 * [KO] Vue 3 환경에서 2D 교차점(+) 동시 리사이즈를 지원하는 2×2 4분할 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step03LayoutSchema } from './layoutSchema';
import { step03ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Pure 2×2 quad grid mode with 2D corner intersection
    [KO] 2D 중앙 교차점(+)을 갖춘 순수 2×2 4분할 그리드 구동
  -->
  <RedDokia
    :views="step03ViewsSchema"
    :defaultLayout="step03LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
