<!--
  [EN] Declares `layout.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
  [KO] `layout.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSchema?.title ?? viewId }}</h3>
    <p>
      Close all tabs in this <code>contents</code> group to trigger
      <code>emptyContents</code>.
    </p>
    <button type="button" @click="controller.closeAllViews()">
      Close All Tabs
    </button>
  </div>
</template>
