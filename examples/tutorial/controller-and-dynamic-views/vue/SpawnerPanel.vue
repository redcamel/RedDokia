<!--
  [EN] Collapsible sidebar toggled by the external toolbar, displaying the live count of dynamic runtime views.
  [KO] 외부 툴바로 접고 펼치는 사이드바 패널로, 현재 열린 동적 런타임 뷰 개수를 표시합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const runtimeCount = computed(
  () => Object.keys(props.layoutState.runtimeViews ?? {}).length
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">Sidebar</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      The external toolbar drives this workspace via <code>openView()</code>,
      <code>toggleEdgeBar('left')</code>, and <code>resetLayout()</code>. Active
      <code>layoutState.runtimeViews</code>: <strong>{{ runtimeCount }}</strong>.
    </p>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try spawning new entity tabs from the toolbar above and watch the runtime
      view count update live.
    </p>
  </div>
</template>
