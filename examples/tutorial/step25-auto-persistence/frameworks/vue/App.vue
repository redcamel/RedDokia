<script setup lang="ts">
/**
 * [EN] Mounts the Step 25 Auto-Persistence workspace in Vue 3 with `storageKey` and `storageVersion`.
 * [KO] `storageKey`와 `storageVersion`을 설정하여 Vue 3 환경에서 자동 영속화 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step25LayoutSchema } from '../../layoutSchema';
import { step25ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Automatic localStorage persistence with schema version guard
    [KO] 스키마 버전 가드가 적용된 자동 localStorage 영속화 워크스페이스
  -->
  <RedDokia
    :views="step25ViewsSchema"
    :defaultLayout="step25LayoutSchema"
    storageKey="reddokia-tutorial-step25"
    storageVersion="v1"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
