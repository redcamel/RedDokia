<!--
  [EN] Enables optional `localStorage` auto-save via `storage-key` (omit to keep layouts memory-only).
  [EN] Manual snapshots via `controller.exportLayoutJson()` / `importLayoutJson()` work with or without `storage-key`.
  [KO] `storage-key`로 `localStorage` 자동 저장·복원을 활성화합니다 (생략 시 브라우저 저장소를 쓰지 않고 메모리 전용으로 동작).
  [KO] `controller.exportLayoutJson()` / `importLayoutJson()` 수동 JSON 스냅샷은 `storage-key` 유무와 관계없이 사용할 수 있습니다.
-->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    storage-key="reddokia-tutorial-persistence-v1"
  />
</template>
