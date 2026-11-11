<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `groupId` via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 현재 소속된 `groupId`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Secondary Doc</strong>
    <div class="rd-panel-mono-card">Hosted in group: {{ groupId }}</div>
  </div>
</template>
