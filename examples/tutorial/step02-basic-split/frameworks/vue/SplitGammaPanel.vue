<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Bottom-right panel inside the nested vertical column split ('basic-right-col')
// [KO] 우측 중첩 세로 분할('basic-right-col')의 하단 패널 컴포넌트
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span class="rd-panel-badge rd-panel-badge--teal">type: 'col' (Bottom) · weight: 45</span>
      </div>
      <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
    </div>
    <div class="rd-panel-row">
      <button type="button" class="rd-panel-btn" @click="controller.equalizeSplit('basic-right-col')">
        Equalize Right Col
      </button>
    </div>
  </div>
</template>
