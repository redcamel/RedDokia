<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `viewSpec` and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const count = computed(() =>
  typeof props.viewSpec?.badge === 'number'
    ? props.viewSpec.badge
    : Number(props.viewSpec?.badge || 0)
);
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title">Live Tab Badge Count: {{ count }}</div>
    <div class="rd-panel-body">
      Update tab notification badges dynamically via controller.updateView('dirty-problems', { badge }).
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Increment or clear the tab badge counter dynamically
        [KO] 탭 배지 카운터를 동적으로 증가시키거나 초기화
      -->
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.updateView('dirty-problems', { badge: count + 1 })"
      >
        +1 Diagnostic
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.updateView('dirty-problems', { badge: count + 5 })"
      >
        +5 Warnings
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.updateView('dirty-problems', { badge: '' })"
      >
        Clear Badge
      </button>
    </div>
  </div>
</template>
