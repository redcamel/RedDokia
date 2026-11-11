<script setup lang="ts">
/**
 * [EN] Mounts the 5-Corner peripheral EdgeSlot IDE shell in Vue 3.
 * [KO] Vue 3 환경에서 좌·우 EdgeBar 레일 및 하단 상태바와 연동되는 5-Corner 외곽 슬롯 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step06LayoutSchema } from './layoutSchema';
import { step06ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step06ViewsSchema"
    :defaultLayout="step06LayoutSchema"
    :showTopBar="false"
    :showStatusBar="true"
  />
</template>
