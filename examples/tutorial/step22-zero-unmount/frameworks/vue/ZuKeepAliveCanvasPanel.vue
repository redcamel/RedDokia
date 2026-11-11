<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `groupId` and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `groupId`와 `controller`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const mounts = ref(0);
const unmounts = ref(0);
const ticks = ref(0);
const note = ref('WebGL Context #1');
let timerId: number | null = null;

onMounted(() => {
  mounts.value += 1;
  timerId = window.setInterval(() => {
    ticks.value += 1;
  }, 1000);
});

onUnmounted(() => {
  unmounts.value += 1;
  if (timerId !== null) window.clearInterval(timerId);
});
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">Step 22 · Zero-Unmount Keep-Alive</div>
    <!--
      [EN] `DOM Unmount` stays at `0` even when docking to another group or floating
      [KO] 다른 그룹으로 도킹하거나 플로팅 창으로 분리해도 `DOM Unmount` 횟수는 `0`으로 유지됨
    -->
    <div class="rd-panel-mono-card">
      Mounts: <strong>{{ mounts }}</strong> · DOM Unmount: <strong>{{ unmounts }}</strong> · Timer: <strong>{{ ticks }}s</strong> · Host: <strong>{{ groupId ?? 'floating' }}</strong>
    </div>
    <input v-model="note" class="rd-panel-input" />
    <div class="rd-panel-row">
      <button type="button" class="rd-panel-btn" @click="ticks += 10">+10 Ticks</button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.dockViewToGroup('zu-keepalive-canvas', 'zu-right-group', 'center')"
      >
        Move Right
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.floatView('zu-keepalive-canvas', { width: 340, height: 240 })"
      >
        Float Tab
      </button>
    </div>
  </div>
</template>
