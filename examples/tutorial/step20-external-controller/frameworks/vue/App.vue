<script setup lang="ts">
/**
 * [EN] Controls the workspace from external toolbar buttons in Vue 3 using `ref`.
 * [KO] Vue 3에서 컴포넌트 `ref`로 외부 버튼에서 포커스 이동·탭 이동·최대화를 직접 호출합니다.
 */
import { ref } from 'vue';
import { RedDokiaGrid, type RedDokiaVueExpose } from 'reddokia/vue';
import { step20LayoutSchema } from './layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <header style="display: flex; gap: 8px; padding: 8px">
      <button @click="dockRef?.focusAdjacentGroup('left')">← Focus Left</button>
      <button @click="dockRef?.focusAdjacentGroup('right')">Focus Right →</button>
      <button @click="dockRef?.moveActiveViewToAdjacentGroup('right')">Move Tab ⇥</button>
      <button @click="dockRef?.toggleMaximizeGroup()">Zen Maximize</button>
      <button @click="dockRef?.resetLayout()">Reset</button>
    </header>

    <div style="flex: 1; min-height: 0">
      <RedDokiaGrid
        ref="dockRef"
        :views="step20ViewsSchema"
        :defaultLayout="step20LayoutSchema"
      />
    </div>
  </div>
</template>
