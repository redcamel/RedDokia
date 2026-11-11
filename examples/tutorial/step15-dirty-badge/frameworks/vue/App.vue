<script setup lang="ts">
/**
 * [EN] Mounts the Dirty Indicator (`●`) & Dynamic Tab Badges workspace in Vue 3.
 * [KO] Vue 3 환경에서 탭 미저장 표시(`●`) 및 동적 알림 배지 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step15LayoutSchema } from './layoutSchema';
import { step15ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Workspace demonstrating unsaved dot (`dirty: true`) and live tab notification badges
    [KO] 미저장 점(`dirty: true`) 및 실시간 탭 알림 배지를 시연하는 워크스페이스
  -->
  <RedDokia
    :views="step15ViewsSchema"
    :defaultLayout="step15LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
