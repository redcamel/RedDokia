<script setup lang="ts">
/**
 * [EN] Mounts the Step 30 120fps Direct-DOM Resize & WAI-ARIA Sash workspace in Vue 3.
 * [KO] Vue 3 환경에서 Step 30 120fps 직접 DOM 리사이즈 스트림 및 WAI-ARIA 접근성 워크스페이스를 렌더링합니다.
 */
import type { RedDokiaViewResizeEvent } from 'reddokia';
import { RedDokia } from 'reddokia/vue';
import { step30LayoutSchema } from '../../layoutSchema';
import { step30ViewsSchema } from './viewsSchema';

let resizeTickCount = 0;

// [EN] Stream 120fps resize coordinates directly to DOM `textContent`
// [KO] 120fps 리사이즈 좌표를 DOM `textContent`에 직접 스트리밍
function handleViewResize(event: RedDokiaViewResizeEvent) {
  resizeTickCount += 1;
  const el = document.querySelector<HTMLSpanElement>('[data-rsz-stream]');
  if (el) {
    el.textContent = `#${resizeTickCount} · ${event.viewId} → ${event.width | 0} × ${event.height | 0} px`;
  }
}
</script>

<template>
  <!--
    [EN] Zero-GC 120fps resize stream and WAI-ARIA keyboard sash navigation
    [KO] Zero-GC 120fps 리사이즈 스트림 및 WAI-ARIA 키보드 분할선 워크스페이스
  -->
  <RedDokia
    :views="step30ViewsSchema"
    :defaultLayout="step30LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
    :onViewResize="handleViewResize"
  />
</template>
