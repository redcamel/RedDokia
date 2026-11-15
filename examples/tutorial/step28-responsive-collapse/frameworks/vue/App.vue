<script setup lang="ts">
/**
 * [EN] Automatically collapses sidebars when the viewport narrows (`responsiveCollapse`).
 * [KO] 화면 폭이 좁아지면 우측 → 좌측 → 하단 순서로 사이드바를 자동 접어 중앙 영역을 보호합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step28ViewsSchema"
    :defaultLayout="step28LayoutSchema"
    :responsiveCollapse="true"
    :showTopBar="false"
    :showStatusBar="false"
  />
</template>
