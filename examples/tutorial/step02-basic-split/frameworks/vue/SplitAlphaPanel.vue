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
        <span class="rd-panel-badge rd-panel-badge--teal">type: 'row' (Left) · weight: 45</span>
      </div>
      <!--
        [EN] Live pixel dimensions updated at 120fps during sash drag
        [KO] 분할선(Sash) 드래그 시 120fps로 갱신되는 실시간 크기
      -->
      <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Equalize the horizontal root split ('basic-root') to 50:50
        [KO] 루트 가로 분할('basic-root')의 비율을 50:50으로 균등 배분
      -->
      <button type="button" class="rd-panel-btn" @click="controller.equalizeSplit('basic-root')">
        Equalize Root Row
      </button>
    </div>
  </div>
</template>
