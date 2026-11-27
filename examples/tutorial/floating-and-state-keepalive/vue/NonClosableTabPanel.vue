<!--
  [EN] Left panel: tests floating a non-closable tab (`closable: false`) where close (×) buttons stay hidden.
  [KO] 좌측 패널: 닫기 불가 탭(`closable: false`)의 플로팅 시 닫기(×) 버튼이 숨겨지는 동작을 테스트합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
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
      <li>Drag the tab back into the grid or click Re-Dock below</li>
    </ul>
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
</template>
