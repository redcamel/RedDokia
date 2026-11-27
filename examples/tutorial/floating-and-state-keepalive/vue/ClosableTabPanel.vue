<!--
  [EN] Center panel: tests floating a standard closable tab where tab & window close (×) buttons stay available.
  [KO] 중앙 패널: 닫기 가능한 일반 탭의 플로팅(탭·창 × 버튼 표시)을 테스트합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>2. Closable Tab</h3>
    <ul>
      <li>
        Default <code>closable: true</code> — shows tab &amp; window close (×) buttons when floated
      </li>
      <li>
        <code>isFloating</code>: <strong>{{ Boolean(isFloating) }}</strong> ·
        <code>isPopout</code>: <strong>{{ Boolean(isPopout) }}</strong>
      </li>
      <li>
        Hold <code>Alt + Drag</code> on any tab or click below to float
      </li>
    </ul>
    <template v-if="!isPopout">
      <button
        v-if="isFloating && groupId"
        type="button"
        @click="controller.redockFloatingGroup(groupId)"
      >
        Re-Dock to Grid
      </button>
      <button v-else type="button" @click="controller.floatView(viewId)">
        Float Closable Tab
      </button>
    </template>
  </div>
</template>
