<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

// [EN] Receives live `width`, `height`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">
          SIDEBARS VS. SLIDE-OVER DRAWERS
        </span>
      </div>
      <h4 class="rd-panel-title rd-panel-title--spaced">
        Workspace.tsx ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </h4>
      <p class="rd-panel-body">
        Standard sidebars (<code class="rd-panel-inline-code">left-top</code>,
        <code class="rd-panel-inline-code">bottom</code>) push and resize the center grid, while slots in
        <code class="rd-panel-inline-code">edgeDrawerSlots=['right-top']</code> slide over as an overlay without resizing the editor.
      </p>
    </div>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleEdgeSlot('left-top')"
      >
        Toggle Left Sidebar
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleEdgeSlot('bottom')"
      >
        Toggle Bottom Terminal
      </button>
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.toggleEdgeSlotDrawer('right-top')"
      >
        Toggle Right AI Drawer
      </button>
    </div>
  </div>
</template>
