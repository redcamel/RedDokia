<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Top-right panel inside the nested vertical column split ('basic-right-col')
// [KO] 우측 중첩 세로 분할('basic-right-col')의 상단 패널 컴포넌트
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">type: 'col' (Top) · weight: 55</span>
      </div>
      <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Equalize the nested vertical column split ('basic-right-col') to 50:50
        [KO] 우측 중첩 세로 분할('basic-right-col')의 상하 비율을 50:50으로 균등 배분
      -->
      <button type="button" class="rd-panel-btn" @click="controller.equalizeSplit('basic-right-col')">
        Equalize Right Col
      </button>
    </div>
  </div>
</template>
