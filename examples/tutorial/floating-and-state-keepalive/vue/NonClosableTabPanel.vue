<!--
  [EN] Left panel: tests floating a non-closable tab (`closable: false`) while preserving live input state (Zero-Unmount).
  [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅(× 버튼 숨김)과 입력 상태 보존(Zero-Unmount)을 테스트합니다.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const note = ref('State survives floating...');
const floatingGroup = computed(() =>
  (props.layoutState.floatingGroups ?? []).find((group) =>
    group.views.includes(props.viewId)
  )
);
</script>

<template>
  <div style="padding: 20px">
    <h3>1. Non-Closable Tab</h3>
    <ul>
      <li>
        <code>closable: false</code> — close (×) button stays hidden even when floated
      </li>
      <li>Edit the text below and float/redock to verify state keep-alive</li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <input
        v-model="note"
        type="text"
        placeholder="Type before floating..."
      />
      <button
        v-if="floatingGroup"
        type="button"
        @click="controller.redockFloatingGroup(floatingGroup.id)"
      >
        Re-Dock to Grid
      </button>
      <button v-else type="button" @click="controller.floatView(viewId)">
        Float Non-Closable Tab
      </button>
    </div>
  </div>
</template>
