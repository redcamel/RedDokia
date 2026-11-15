<script setup lang="ts">
/**
 * [EN] Mounts the Pinned Tabs (`pinned`), Dirty Indicator (`dirty`), Live Badges (`badge`), and Bulk Close (`closeSavedViews`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 고정 탭(`pinned`), 미저장 도트(`dirty`), 실시간 배지(`badge`), 일괄 닫기(`closeSavedViews`) 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step09LayoutSchema } from '../layoutSchema';
import { step09ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step09ViewsSchema"
    :layout="step09LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
