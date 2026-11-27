<!--
  [EN] Right EdgeBar panel: tests single-tab & multi-tab EdgeBar floating (flat header, no close ×, Dock Back to EdgeBar).
  [KO] 우측 에지바 패널: 단일·멀티 탭 에지바 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹)을 테스트합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>3. {{ viewSchema?.title ?? viewId }}</h3>
    <ul>
      <li>Floats with a flat tool-window header (single) and no close (×) button</li>
      <li>
        <code>isFloating</code>: <strong>{{ Boolean(isFloating) }}</strong> ·
        <code>isPopout</code>: <strong>{{ Boolean(isPopout) }}</strong>
      </li>
      <li>Cannot be dropped into main content panels — returns to its EdgeBar</li>
    </ul>
    <template v-if="!isPopout">
      <button
        v-if="isFloating && groupId"
        type="button"
        @click="controller.redockFloatingGroup(groupId)"
      >
        Dock Back to EdgeBar
      </button>
      <div v-else style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" @click="controller.floatView(viewId)">
          Float EdgeBar Tab
        </button>
        <button type="button" @click="controller.floatGroup('rightTopEdgeBar')">
          Float EdgeBar Group
        </button>
      </div>
    </template>
  </div>
</template>
