<!--
  [EN] Detaches tabs into floating windows (`floatView` / `Alt+Drag`) without unmounting live component state.
  [KO] `floatView` 또는 `Alt+드래그`로 탭을 플로팅 창으로 분리해도 컴포넌트 내부 상태가 유지(Zero-Unmount)됩니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const floatingGroups = computed(() => props.layoutState.floatingGroups ?? []);
</script>

<template>
  <div style="padding: 20px">
    <h3>Floating Control</h3>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button
        type="button"
        @click="
          controller.floatView('stateful-counter', {
            left: 60,
            top: 48,
            width: 360,
            height: 250,
          })
        "
      >
        floatView('stateful-counter')
      </button>
      <button
        type="button"
        @click="
          controller.floatGroup('rightTopEdgeBar', {
            left: 110,
            top: 80,
            width: 320,
            height: 220,
          })
        "
      >
        floatGroup('rightTopEdgeBar')
      </button>
    </div>

    <ul>
      <template v-if="floatingGroups.length > 0">
        <li v-for="fg in floatingGroups" :key="fg.id">
          <strong>{{ fg.id }}</strong> · [{{ fg.views.join(', ') }}]
          <button
            type="button"
            @click="controller.redockFloatingGroup(fg.id)"
          >
            Redock
          </button>
        </li>
      </template>
      <li v-else>
        No active floating windows — click a button above or
        <code>Alt + Drag</code> a tab
      </li>
    </ul>
  </div>
</template>
