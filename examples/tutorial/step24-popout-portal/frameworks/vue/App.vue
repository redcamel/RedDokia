<script setup lang="ts">
/**
 * [EN] Mounts the Step 24 Multi-Monitor Popout Portal workspace in Vue 3.
 * [KO] Vue 3 환경에서 Step 24 다중 모니터 팝아웃 포털 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step24LayoutSchema } from '../../layoutSchema';
import { step24ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Multi-monitor popout portal workspace
    [KO] 다중 모니터 팝아웃 포털 워크스페이스 구동
  -->
  <RedDokia
    :views="step24ViewsSchema"
    :defaultLayout="step24LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
