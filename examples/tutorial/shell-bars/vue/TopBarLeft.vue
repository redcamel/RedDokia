<script setup lang="ts">
import type { RedDokiaSlotRenderProps } from 'reddokia';

defineProps<RedDokiaSlotRenderProps>();
</script>

<template>
  <!--
    [EN] Custom TopBar left-side component (`topBar.renderLeft`) toggling the left sidebar column.
    [KO] 상단바 좌측 슬롯(`topBar.renderLeft`)에서 좌측 사이드바를 열고 닫는 Vue 컴포넌트입니다.
  -->
  <button type="button" @click="controller.toggleLeftColumn()">
    Toggle Sidebar
  </button>
</template>
