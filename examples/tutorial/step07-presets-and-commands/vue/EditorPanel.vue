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
        <span class="rd-panel-badge rd-panel-badge--teal">
          LAYOUT PRESETS &amp; COMMAND PALETTE
        </span>
      </div>
      <h4 class="rd-panel-title rd-panel-title--spaced">
        EngineLoop.ts ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </h4>
      <p class="rd-panel-body">
        Switch workspace presets from the TopBar <strong>Layout</strong> menu or
        <code class="rd-panel-inline-code">Ctrl+K</code> Command Palette.
      </p>
    </div>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.openCommandPalette()"
      >
        Open Command Palette (Ctrl+K)
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.activateView('debugger')"
      >
        Focus Debugger
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.activateView('console')"
      >
        Focus Console
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.resetLayout()"
      >
        Reset Layout
      </button>
    </div>
  </div>
</template>
