<script setup lang="ts">
/**
 * [EN] Mounts the Headerless (`showHeader: false`) & Locked (`locked: true`) Kiosk group workspace in Vue 3.
 * [KO] Vue 3 환경에서 헤더리스(`showHeader: false`) 및 잠금(`locked: true`) 그룹 옵션을 시연하는 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step08LayoutSchema } from './layoutSchema';
import { step08ViewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    :views="step08ViewsSchema"
    :defaultLayout="step08LayoutSchema"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
  />
</template>
