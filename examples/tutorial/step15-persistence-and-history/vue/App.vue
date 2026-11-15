<script setup lang="ts">
/**
 * [EN] Combines `storageKey` auto-save, `exportLayoutJson()` / `importLayoutJson()`, and `undoLayout()` / `redoLayout()` in Vue 3.
 * [KO] Vue 3에서 `storageKey` 자동 영속화, JSON 스냅샷 내보내기/불러오기, 레이아웃 Undo/Redo를 통합 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step15LayoutSchema } from '../layoutSchema';
import { step15ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step15ViewsSchema"
    :layout="step15LayoutSchema"
    storageKey="reddokia-tutorial-step15"
    storageVersion="v1"
  />
</template>
