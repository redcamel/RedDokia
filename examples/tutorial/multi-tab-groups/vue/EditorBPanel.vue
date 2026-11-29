<!--
  [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
  [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ props.viewSchema?.title || props.viewId }}</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      Stacked alongside <code>Editor A</code> in
      <code>['editor-a', 'editor-b']</code>. Its tab icon uses an inline SVG
      string (<code>icon: sparklesIcon</code>) imported via <code>?raw</code>.
    </p>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Drag this tab header onto another panel or edge to split it into a new
      group.
    </p>
  </div>
</template>
