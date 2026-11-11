<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `width`, `height`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

// [EN] Equalize root row and both left/right columns back to 50:50
// [KO] 루트 가로 분할과 좌·우 세로 컬럼을 모두 50:50 정중앙으로 균등 정렬
const equalizeAll = () => {
  props.controller.equalizeSplit('quad-root');
  props.controller.equalizeSplit('quad-left-col');
  props.controller.equalizeSplit('quad-right-col');
};
</script>

<template>
  <div class="rd-panel-root rd-panel-root--between">
    <div style="text-align: left">
      <div>
        <span class="rd-panel-badge">QUADRANT NW</span>
      </div>
      <div class="rd-panel-hero">{{ Math.round(width) }} × {{ Math.round(height) }}px</div>
    </div>
    <div style="display: flex; justify-content: flex-start">
      <button type="button" class="rd-panel-btn rd-panel-btn--mono" @click="equalizeAll">
        2D Center (+) ↘
      </button>
    </div>
  </div>
</template>
