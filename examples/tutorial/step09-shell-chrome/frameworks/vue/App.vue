<script setup lang="ts">
/**
 * [EN] Mounts the full workbench shell with TopBar, StatusBar, and custom `#top-bar-right` / `#status-bar-right` slots in Vue 3.
 * [KO] Vue 3 환경에서 내장 TopBar·StatusBar 및 `#top-bar-right` / `#status-bar-right` 슬롯을 갖춘 풀 워크벤치 쉘을 렌더링합니다.
 */
import { ref } from 'vue';
import { RedDokia } from 'reddokia/vue';
import { step09LayoutSchema } from './layoutSchema';
import { step09ViewsSchema } from './viewsSchema';
import '../../../panelStyles.css';

const deploys = ref(1);
</script>

<template>
  <RedDokia
    :views="step09ViewsSchema"
    :defaultLayout="step09LayoutSchema"
    :showTopBar="true"
    :showStatusBar="true"
    title="RedDokia Cloud Studio"
    logoText="CS"
  >
    <!--
      [EN] Custom actions injected into the right side of the TopBar via `#top-bar-right`
      [KO] `#top-bar-right` 슬롯으로 상단 TopBar 우측 끝에 주입되는 커스텀 액션 버튼
    -->
    <template #top-bar-right="{ controller }">
      <div style="display: flex; align-items: center; gap: 8px; margin-right: 6px">
        <button
          type="button"
          class="rd-panel-btn"
          style="min-height: 30px; padding: 5px 12px"
          @click="controller.toggleMaximizeGroup('chrome-center')"
        >
          Zen
        </button>
        <button
          type="button"
          class="rd-panel-btn rd-panel-btn--primary"
          style="min-height: 30px; padding: 5px 12px"
          @click="deploys += 1"
        >
          Deploy #{{ deploys }}
        </button>
      </div>
    </template>

    <!--
      [EN] Custom status indicator injected into the right side of the StatusBar via `#status-bar-right`
      [KO] `#status-bar-right` 슬롯으로 하단 StatusBar 우측 끝에 주입되는 커스텀 상태 배지
    -->
    <template #status-bar-right>
      <span
        class="rd-panel-badge rd-panel-badge--teal"
        style="min-height: 22px; padding: 2px 10px"
      >
        FPS: 120 · Branch: main
      </span>
    </template>
  </RedDokia>
</template>
