<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Secondary monitor panel included when popping out the side group
// [KO] 보조 모니터 그룹 팝아웃 시 함께 분리되는 Monitor B 패널입니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Monitor B · Secondary Feed</strong>
    <div class="rd-panel-body">
      Included when
      <code class="rd-panel-inline-code">popoutGroup('pop-side-group')</code>
      launches a multi-tab OS popout window.
    </div>
  </div>
</template>
