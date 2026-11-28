<!--
  [EN] Displays payload metadata (`params`) injected when a widget is docked via `startExternalDrag()`.
  [KO] `startExternalDrag()`로 도킹된 위젯의 메타데이터(`params`)를 표시합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>
      {{ viewSchema?.title ?? viewId }} (<code>{{ viewId }}</code>)
    </h3>
    <p v-if="params?.source === 'Initial Workspace'">
      Press and drag <strong>Chart Widget</strong> from the top bar onto any
      edge or center docking zone.
    </p>
    <pre>{{ JSON.stringify(params ?? {}, null, 2) }}</pre>
  </div>
</template>
