<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width`, `height`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">
          COMMAND PALETTE &amp; LAYOUT PRESETS
        </span>
      </div>
      <!--
        [EN] Live pixel dimensions of the center editor stage
        [KO] 중앙 에디터 영역의 실시간 픽셀 크기
      -->
      <h4 class="rd-panel-title rd-panel-title--spaced">
        EngineLoop.ts ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </h4>
      <p class="rd-panel-body">
        Press <code class="rd-panel-inline-code">Ctrl+K</code> (or TopBar Layout menu) to switch between Coding, Debug Triage, and Deep Focus presets.
      </p>
    </div>
    <div>
      <!--
        [EN] Programmatically open the Command Palette overlay
        [KO] 프로그래밍 방식으로 커맨드 팔레트 오버레이 열기
      -->
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.openCommandPalette()"
      >
        Open Command Palette (Ctrl+K)
      </button>
    </div>
  </div>
</template>
