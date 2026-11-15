<script setup lang="ts">
/**
 * [EN] Mounts a 2-pane split workspace in Vue 3 by passing `views` and `defaultLayout`.
 * [KO] Vue 3에서 `views`(패널 목록)와 `defaultLayout`(초기 배치)만 전달하여 2단 분할 워크스페이스를 띄웁니다.
 */
import { RedDokiaGrid } from 'reddokia/vue';
import { step01LayoutSchema } from './layoutSchema';
import { step01ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokiaGrid
    :views="step01ViewsSchema"
    :defaultLayout="step01LayoutSchema"
  />
</template>
