<script setup lang="ts">
/**
 * [EN] Mounts the Dynamic Views & Parameterized Templates workspace in Vue 3.
 * [KO] Vue 3 환경에서 동적 뷰 등록 및 파라미터화된 템플릿 복제 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step21LayoutSchema } from './layoutSchema';
import { step21ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Pure grid mode with dynamic template spawning
    [KO] 동적 템플릿 인스턴스 생성을 지원하는 그리드 구동
  -->
  <RedDokia
    :views="step21ViewsSchema"
    :defaultLayout="step21LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
