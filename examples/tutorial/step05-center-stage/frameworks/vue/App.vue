<script setup lang="ts">
/**
 * [EN] Mounts the CenterStage protection & `#empty-center` scoped slot welcome screen in Vue 3.
 * [KO] Vue 3 환경에서 `centerStage: true` 영역 보존 및 `#empty-center` 슬롯 웰컴 화면을 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step05LayoutSchema } from './layoutSchema';
import { step05ViewsSchema } from './viewsSchema';
import '../../../panelStyles.css';
</script>

<template>
  <RedDokia
    :views="step05ViewsSchema"
    :defaultLayout="step05LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  >
    <!--
      [EN] Custom welcome UI rendered via the `#empty-center` scoped slot when `centerStage` has zero open tabs
      [KO] `centerStage` 그룹의 모든 탭이 닫혔을 때 `#empty-center` 슬롯으로 표시할 커스텀 웰컴 화면
    -->
    <template #empty-center="{ controller }">
      <div
        style="
          height: 100%;
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          text-align: center;
          background: var(--rd-editor-bg);
          color: var(--rd-text-main);
        "
      >
        <span class="rd-panel-badge rd-panel-badge--teal rd-panel-pill">
          CENTER STAGE PROTECTED
        </span>
        <h3 class="rd-panel-title">No Open Documents</h3>
        <p class="rd-panel-body" style="max-width: 420px">
          Even with zero tabs,
          <code class="rd-panel-inline-code">centerStage: true</code>
          preserves the workspace frame.
        </p>
        <div class="rd-panel-row" style="justify-content: center">
          <button
            type="button"
            class="rd-panel-btn rd-panel-btn--primary"
            @click="controller.openView('cs-doc-1', 'cs-main-stage')"
          >
            Reopen SceneGraph.tsx
          </button>
          <button
            type="button"
            class="rd-panel-btn"
            @click="controller.resetLayout()"
          >
            Reset All
          </button>
        </div>
      </div>
    </template>
  </RedDokia>
</template>
