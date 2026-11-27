var e=`<script setup lang="ts">
import type { RedDokiaSlotRenderProps } from 'reddokia';

defineProps<RedDokiaSlotRenderProps>();
<\/script>

<template>
  <!--
    [EN] Custom StatusBar right-side component (\`statusBar.renderRight\`) displaying the active theme ID.
    [KO] 하단 상태바 우측 슬롯(\`statusBar.renderRight\`)에 현재 활성 테마를 표시하는 Vue 컴포넌트입니다.
  -->
  <span>Theme: {{ layoutState.themeId }}</span>
</template>
`;export{e as default};