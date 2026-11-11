<script setup lang="ts">
/**
 * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 비동기 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 렌더링합니다.
 */
import type { RedDokiaViewSchema } from 'reddokia';
import { RedDokia } from 'reddokia/vue';
import { step16LayoutSchema } from './layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

// [EN] Intercept tab closure when `dirty: true`
// [KO] `dirty: true` 상태인 탭을 닫을 때 비동기 확인 가드 실행
async function handleBeforeClose(viewId: string, viewSpec?: RedDokiaViewSchema) {
  if (!viewSpec?.dirty) return true;
  return window.confirm(`Discard unsaved changes in "${viewSpec.title || viewId}"?`);
}
</script>

<template>
  <RedDokia
    :views="step16ViewsSchema"
    :defaultLayout="step16LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
    :onBeforeCloseView="handleBeforeClose"
  />
</template>
