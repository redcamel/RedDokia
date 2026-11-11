<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] WAI-ARIA keyboard sash navigation guide panel
// [KO] WAI-ARIA 키보드 분할선 조작 가이드 패널입니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">
      WAI-ARIA Keyboard Sash Navigation
    </strong>
    <div class="rd-panel-body">
      • Press <code class="rd-panel-inline-code">Tab</code> to focus a
      <code class="rd-panel-inline-code">role="separator"</code> Sash.<br />
      • Press <code class="rd-panel-inline-code">ArrowLeft</code> /
      <code class="rd-panel-inline-code">ArrowRight</code> or
      <code class="rd-panel-inline-code">ArrowUp</code> /
      <code class="rd-panel-inline-code">ArrowDown</code> to resize.<br />
      • Press <code class="rd-panel-inline-code">Enter</code> (or double-click
      Sash) to equalize split siblings!
    </div>
  </div>
</template>
