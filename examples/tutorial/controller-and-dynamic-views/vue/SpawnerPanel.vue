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
  <div style="padding: 20px">
    <h3>Sidebar</h3>
    <p>
      Use the external toolbar above to spawn parameterized tabs, toggle this
      sidebar, or reset the layout.
    </p>
    <p>
      Runtime views: <strong>{{ runtimeCount }}</strong>
    </p>
  </div>
</template>
