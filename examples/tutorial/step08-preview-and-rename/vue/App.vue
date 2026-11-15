<script setup lang="ts">
/**
 * [EN] Mounts the Italic Preview Tab (`preview: true`) & Inline Tab Rename (`renamable: true`, `F2`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 이탤릭 프리뷰 탭(`preview: true`) 승격 및 인라인 탭 이름 변경(`renamable: true`, `F2`) 워크스페이스를 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step08LayoutSchema } from '../layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

const lastRenamed = ref('Press F2 on a focused tab or click Rename below');
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <div style="padding: 6px 16px; font-family: var(--rd-font-mono); font-size: 13px">
      onRenameView: <strong>{{ lastRenamed }}</strong>
    </div>
    <div style="flex: 1; min-height: 0">
      <RedDokia
        :views="step08ViewsSchema"
        :layout="step08LayoutSchema"
        :showTopBar="false"
        :showStatusBar="false"
        :showEdgeBars="false"
        @rename-view="(viewId: string, newTitle: string) => (lastRenamed = `${viewId} -> ${newTitle}`)"
      />
    </div>
  </div>
</template>
