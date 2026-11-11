<script setup lang="ts">
/**
 * [EN] Mounts an external host toolbar above `<RedDokia />` in Vue 3 and controls it via `onReady(controller)`.
 * [KO] Vue 3 환경에서 `<RedDokia />` 상단 외부 툴바와 `onReady(controller)` 핸들을 연결합니다.
 */
import { ref } from 'vue';
import type { RedDokiaController, RedDokiaLayoutState } from 'reddokia';
import { RedDokia } from 'reddokia/vue';
import { step20LayoutSchema } from './layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

const controller = ref<RedDokiaController | null>(null);
const activeGroupId = ref('ext-center');
const isZen = ref(false);

function handleReady(ctrl: RedDokiaController) {
  controller.value = ctrl;
}

function handleLayoutChange(state: RedDokiaLayoutState) {
  activeGroupId.value = state.activeGroupId;
  isZen.value = Boolean(state.maximizedGroupId);
}
</script>

<template>
  <!--
    [EN] External Host Toolbar + Pure Grid Stage
    [KO] 외부 호스트 툴바 및 도킹 그리드 스테이지 구성
  -->
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <div>
      <button type="button" @click="controller?.focusAdjacentGroup('left')">← Focus Left</button>
      <button type="button" @click="controller?.focusAdjacentGroup('right')">Focus Right →</button>
      <button type="button" @click="controller?.moveActiveViewToAdjacentGroup('right')">Move Tab Right ⇥</button>
      <button type="button" @click="controller?.toggleMaximizeGroup()">
        {{ isZen ? 'Exit Zen Mode' : 'Zen Mode' }}
      </button>
      <button type="button" @click="controller?.resetLayout()">Reset</button>
      <span>activeGroup: {{ activeGroupId }}</span>
    </div>
    <div style="flex: 1; min-height: 0">
      <RedDokia
        :views="step20ViewsSchema"
        :defaultLayout="step20LayoutSchema"
        :showTopBar="false"
        :showStatusBar="false"
        :showEdgeBars="false"
        :onReady="handleReady"
        :onLayoutChange="handleLayoutChange"
      />
    </div>
  </div>
</template>
