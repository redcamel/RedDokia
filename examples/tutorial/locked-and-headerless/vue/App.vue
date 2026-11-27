<!--
  [EN] Uses `locked: true` to block drops/closes and `showHeader: false` for chromeless canvas/preview panels.
  [KO] `locked: true`로 탭 이동·닫기를 잠그고, `showHeader: false`로 탭 바 없는 순수 뷰포트를 구성합니다.
-->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia :views="viewsSchema" :layout="layoutSchema" />
</template>
