<script setup lang="ts">
/**
 * [EN] Combines responsive sidebar auto-collapse (`responsiveCollapse`) with real-time `@view-resize` telemetry in Vue 3.
 * [KO] Vue 3에서 반응형 사이드바 자동 접힘(`responsiveCollapse`)과 실시간 리사이즈 스트림(`@view-resize`)을 시연합니다.
 */
import type { RedDokiaResizeEvent } from 'reddokia';
import { RedDokia } from 'reddokia/vue';
import { step16LayoutSchema } from '../layoutSchema';
import { writeResizeStreamDom } from './ResizeStreamPanel.vue';
import { step16ViewsSchema } from './viewsSchema';

function handleViewResize(event: RedDokiaResizeEvent) {
  writeResizeStreamDom(event.viewId, event.width, event.height);
}
</script>

<template>
  <RedDokia
    :views="step16ViewsSchema"
    :layout="step16LayoutSchema"
    :showEdgeBars="true"
    :responsiveCollapse="{ rightCollapseWidth: 920, leftCollapseWidth: 680 }"
    @view-resize="handleViewResize"
  />
</template>
