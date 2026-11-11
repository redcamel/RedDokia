<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `viewId`, `groupId`, `width`, `height`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `viewId`, `groupId`, 크기(`width`, `height`), 제어 API(`controller`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">
          PROTECTED · centerStage: true
        </span>
      </div>
      <h4 class="rd-panel-title rd-panel-title--spaced">
        CenterStage Document ({{ viewId }})
      </h4>
      <p class="rd-panel-body">
        Closing every document tab keeps this stage alive and renders custom
        <code class="rd-panel-inline-code">renderEmptyCenter</code> ({{ Math.round(width) }} × {{ Math.round(height) }}px).
      </p>
    </div>
    <div class="rd-panel-row">
      <button
        v-if="groupId"
        type="button"
        class="rd-panel-btn"
        @click="controller.closeAllViews(groupId)"
      >
        Close All Center Tabs
      </button>
      <button type="button" class="rd-panel-btn" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
  </div>
</template>
