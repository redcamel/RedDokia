<script setup lang="ts">
/**
 * [EN] Mounts the Slide-Over Overlay Drawer workspace (`edgeDrawerSlots: ['left-top', 'right-top']`) in Vue 3.
 * [KO] Vue 3 환경에서 `left-top`, `right-top` 슬롯을 오버레이 드로어(`edgeDrawerSlots`)로 구성한 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step07LayoutSchema } from './layoutSchema';
import { step07ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step07ViewsSchema"
    :defaultLayout="step07LayoutSchema"
    :edgeDrawerSlots="['left-top', 'right-top']"
    :showTopBar="false"
    :showStatusBar="false"
  />
</template>
