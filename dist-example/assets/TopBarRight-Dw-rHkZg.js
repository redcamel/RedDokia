var e=`<script setup lang="ts">
import type { RedDokiaSlotRenderProps } from 'reddokia';

defineProps<RedDokiaSlotRenderProps>();
<\/script>

<template>
  <!--
    [EN] Custom TopBar right-side component (\`topBar.renderRight\`) toggling between dark and light themes.
    [KO] 상단바 우측 슬롯(\`topBar.renderRight\`)에서 다크/라이트 테마를 전환하는 Vue 컴포넌트입니다.
  -->
  <button
    type="button"
    @click="
      controller.setTheme(layoutState.themeId === 'dark' ? 'light' : 'dark')
    "
  >
    Switch to {{ layoutState.themeId === 'dark' ? 'Light' : 'Dark' }} Theme
  </button>
</template>
`;export{e as default};