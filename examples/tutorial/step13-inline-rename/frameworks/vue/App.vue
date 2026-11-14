<script setup lang="ts">
/**
 * [EN] Mounts the Inline Tab Rename (`F2` / Double-Click) workspace in Vue 3.
 * [KO] Vue 3 환경에서 인라인 탭 이름 변경(`F2` / 더블 클릭) 워크스페이스를 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step13LayoutSchema } from './layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

const lastRenamed = ref('None yet — double-click a shader tab or press F2');
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <div style="padding: 6px 16px; font-family: var(--rd-font-mono); font-size: 13px">
      onRenameView payload: <strong>{{ lastRenamed }}</strong>
    </div>
    <div style="flex: 1; min-height: 0">
      <!--
        [EN] Listens to `@rename-view` when a tab is renamed via F2, double-click, or controller API
        [KO] F2, 더블 클릭 또는 컨트롤러 API로 탭 이름이 변경될 때 `@rename-view` 이벤트 수신
      -->
      <RedDokia
        :views="step13ViewsSchema"
        :defaultLayout="step13LayoutSchema"
        :showTopBar="false"
        :showStatusBar="false"
        :showEdgeBars="false"
        @rename-view="(viewId: string, newTitle: string) => (lastRenamed = `${viewId} -> ${newTitle}`)"
      />
    </div>
  </div>
</template>
