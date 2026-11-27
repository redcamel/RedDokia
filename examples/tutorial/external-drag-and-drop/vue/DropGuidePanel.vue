<!--
  [EN] Connects external DOM items via `controller.startExternalDrag()` and OS/HTML5 drops via `onExternalNativeDrop`.
  [KO] 외부 DOM 요소는 `controller.startExternalDrag()`, OS/HTML5 파일 드롭은 `onExternalNativeDrop`으로 도킹합니다.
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
    <h3>External Drag &amp; Drop</h3>
    <ul>
      <li>
        <strong>Palette Drag</strong>: Grab either <code>⋮⋮ Drag Widget</code>
        button in the top bar and drop onto any edge or center zone.
      </li>
      <li>
        <strong>Native / OS Drop</strong>: Drag the dashed
        <code>📄 Drop File / Asset</code> chip or drop a real file from your OS
        file explorer.
      </li>
      <li>
        Dropped runtime tabs: <strong>{{ runtimeCount }}</strong>
      </li>
    </ul>
  </div>
</template>
