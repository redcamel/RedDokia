<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives view render props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 뷰 렌더 프로퍼티를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

// [EN] Local state preserved when moving into and out of a popout window
// [KO] 팝아웃 창 분리 및 복귀 시에도 유지되는 로컬 카운터 상태
const count = ref(1);
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Monitor A · Stateful Counter</strong>
    <div class="rd-panel-mono-card">
      Live Counter: <strong>{{ count }}</strong>
    </div>
    <button
      type="button"
      class="rd-panel-btn"
      style="text-align: left"
      @click="count += 1"
    >
      Increment (+1) — Preserved Across OS Window Portal
    </button>
  </div>
</template>
