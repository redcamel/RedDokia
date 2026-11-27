<!--
  [EN] Right EdgeBar panel: tests floating an EdgeBar tool panel (flat header, no close ×, Dock Back to EdgeBar button).
  [KO] 우측 에지바 패널: 에지바 탭 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹 버튼)을 테스트합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const selfFloating = computed(() =>
  (props.layoutState.floatingGroups ?? []).find((fg) =>
    fg.views.includes(props.viewId)
  )
);
</script>

<template>
  <div style="padding: 20px">
    <h3>3. EdgeBar Panel</h3>
    <ul>
      <li>Floats with a flat tool-window header and no close (×) button</li>
      <li>Cannot be dropped into main content panels — returns to its EdgeBar</li>
    </ul>
    <button
      v-if="selfFloating"
      type="button"
      @click="controller.redockFloatingGroup(selfFloating.id)"
    >
      Dock Back to EdgeBar
    </button>
    <button v-else type="button" @click="controller.floatView(viewId)">
      Float EdgeBar Panel
    </button>
  </div>
</template>
