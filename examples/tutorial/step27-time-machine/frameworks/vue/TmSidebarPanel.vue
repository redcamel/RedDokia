<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] History sidebar panel explaining structural history snapshots
// [KO] 구조 변경 스냅샷 동작을 안내하는 좌측 히스토리 사이드바 패널입니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Left Sidebar</strong>
    <div class="rd-panel-body">
      Structural changes (splits, docks, collapse, sash release) push snapshots
      onto the history stack.
    </div>
  </div>
</template>
