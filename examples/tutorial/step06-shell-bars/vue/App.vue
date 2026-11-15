<script setup lang="ts">
/**
 * [EN] Mounts the workbench shell with TopBar, StatusBar, and custom `#top-bar-right` / `#status-bar-right` slots in Vue 3.
 * [KO] Vue 3 환경에서 내장 TopBar·StatusBar 및 `#top-bar-right` / `#status-bar-right` 슬롯을 갖춘 워크벤치 쉘을 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step06LayoutSchema } from '../layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

const deploys = ref(1);
</script>

<template>
  <RedDokia
    :views="step06ViewsSchema"
    :layout="step06LayoutSchema"
    :showTopBar="true"
    :showStatusBar="true"
    title="RedDokia Studio"
    logoText="RD"
  >
    <template #top-bar-right="{ controller }">
      <div style="display: flex; align-items: center; gap: 8px">
        <button
          type="button"
          @click="controller.toggleMaximizeGroup('center')"
        >
          Zen
        </button>
        <button type="button" @click="deploys += 1">
          Deploy #{{ deploys }}
        </button>
      </div>
    </template>

    <template #status-bar-right>
      <span>FPS: 120 · Branch: main</span>
    </template>
  </RedDokia>
</template>
