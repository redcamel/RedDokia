<!--
  [EN] Detaches tabs/groups into native OS browser windows (`popoutView`, `popoutGroup`) and re-docks via `redockPopoutView`.
  [KO] `popoutView` / `popoutGroup`으로 별도 브라우저 창에 분리하고 `redockPopoutView`로 메인 그리드에 복귀시킵니다.
-->
<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
const count = ref(1);
</script>

<template>
  <div style="padding: 20px">
    <h3>Monitor A</h3>
    <ul>
      <li>
        Live counter: <strong>{{ count }}</strong>
      </li>
      <li>
        State stays intact when popped out via <code>popoutView()</code> and
        docked back
      </li>
    </ul>
    <button type="button" @click="count++">
      Increment (+1) — Preserved Across OS Window
    </button>
  </div>
</template>
