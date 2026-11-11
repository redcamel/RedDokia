<script setup lang="ts">
/**
 * [EN] Mounts the Step 26 Lossless JSON Snapshot workspace in Vue 3.
 * [KO] Vue 3 환경에서 Step 26 무손실 JSON 스냅샷 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step26LayoutSchema } from '../../layoutSchema';
import { step26ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Lossless JSON export/import snapshot studio workspace
    [KO] 무손실 JSON 내보내기/가져오기 스냅샷 스튜디오 구동
  -->
  <RedDokia
    :views="step26ViewsSchema"
    :defaultLayout="step26LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
