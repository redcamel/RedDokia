<script setup lang="ts">
/**
 * [EN] Mounts the Step 27 Layout Time Machine (Undo / Redo) workspace in Vue 3.
 * [KO] Vue 3 환경에서 Step 27 레이아웃 타임머신(Undo / Redo) 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step27LayoutSchema } from '../../layoutSchema';
import { step27ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Layout Time Machine workspace with structural Undo/Redo history
    [KO] 구조적 Undo/Redo 히스토리를 지원하는 레이아웃 타임머신 워크스페이스
  -->
  <RedDokia
    :views="step27ViewsSchema"
    :defaultLayout="step27LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
  />
</template>
