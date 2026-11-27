<!--
  [EN] Detaches tabs/groups into native OS browser windows (`popoutView`, `popoutGroup`) and re-docks via `redockPopoutView`.
  [KO] `popoutView` / `popoutGroup`으로 별도 브라우저 창에 분리하고 `redockPopoutView`로 메인 그리드에 복귀시킵니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Monitor B</h3>
    <ul>
      <li>
        Included when <code>popoutGroup('rightTopEdgeBar')</code> launches a multi-tab OS
        popout window
      </li>
    </ul>
  </div>
</template>
