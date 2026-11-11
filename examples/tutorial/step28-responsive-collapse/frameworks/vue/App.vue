<script setup lang="ts">
/**
 * [EN] Mounts the Step 28 Responsive Auto-Collapse workspace in Vue 3 with `responsiveCollapse` enabled.
 * [KO] `responsiveCollapse` 옵션을 활성화하여 Vue 3 환경에서 반응형 자동 접힘 워크스페이스를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';
</script>

<template>
  <!--
    [EN] Responsive edge-column auto-collapse with +32px hysteresis
    [KO] +32px 히스테리시스가 적용된 반응형 엣지 컬럼 자동 접힘 워크스페이스
  -->
  <RedDokia
    :views="step28ViewsSchema"
    :defaultLayout="step28LayoutSchema"
    :responsiveCollapse="true"
    :showTopBar="false"
    :showStatusBar="false"
  />
</template>
