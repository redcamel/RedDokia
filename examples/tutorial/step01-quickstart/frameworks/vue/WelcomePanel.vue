<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width`, `height`, and `controller` props automatically via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 Props로 자동 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-col">
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span>
      </div>
      <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
      <p class="rd-panel-body">
        Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.
      </p>
    </div>
    <div class="rd-panel-row-between">
      <!--
        [EN] Live panel dimensions updated at 120fps
        [KO] 리사이즈 시 120fps로 갱신되는 실시간 패널 크기
      -->
      <code class="rd-panel-code-readout">{{ Math.round(width) }} × {{ Math.round(height) }}px</code>
      <!--
        [EN] Equalize split to 50:50 via controller
        [KO] 컨트롤러 API로 루트 분할 비율을 50:50 균등 정렬
      -->
      <button type="button" class="rd-panel-btn" @click="controller.equalizeSplit('qs-root')">
        Equalize 50:50
      </button>
    </div>
  </div>
</template>
