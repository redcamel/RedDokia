<script setup lang="ts">
/**
 * [EN] Mounts the nested Row/Col split workspace in Vue 3.
 * [KO] Vue 3 환경에서 가로(row)·세로(col) 중첩 분할 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step02LayoutSchema } from './layoutSchema';
import { step02ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Pure grid mode with nested row + col split layout
    [KO] 가로(row) + 세로(col) 중첩 분할 레이아웃 구동
  -->
  <RedDokia
    :views="step02ViewsSchema"
    :defaultLayout="step02LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
