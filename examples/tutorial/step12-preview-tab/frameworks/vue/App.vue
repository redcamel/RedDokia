<script setup lang="ts">
/**
 * [EN] Mounts the VS Code-style Preview Tab (italic) vs Permanent Tab Promotion workspace in Vue 3.
 * [KO] Vue 3 환경에서 VS Code 스타일 프리뷰 탭(이탤릭) 및 영구 탭 승격 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step12LayoutSchema } from './layoutSchema';
import { step12ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Explorer + Center Editor Stage layout with Preview Tab slot reuse
    [KO] 프리뷰 탭 슬롯 재사용을 지원하는 파일 탐색기 + 중앙 에디터 스테이지 레이아웃
  -->
  <RedDokia
    :views="step12ViewsSchema"
    :defaultLayout="step12LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
