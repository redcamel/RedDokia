<!--
  [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
  [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
const isPerView = props.viewId === 'per-view-actions-tab';
</script>

<template>
  <div style="padding: 18px; font-size: 13px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ props.viewSchema?.title || props.viewId }}</h3>
    <p v-if="isPerView" style="margin: 0 0 10px; opacity: 0.85">
      This tab declares its own <code>viewSchema.groupActions</code>. When
      active, the group header buttons switch to
      <strong>● (Toggle Dirty)</strong> and
      <strong>★ (Highlight Icon)</strong>.
    </p>
    <p v-else style="margin: 0 0 10px; opacity: 0.85">
      This tab uses the global <code>groupActions</code> prop on
      <code>&lt;RedDokia /&gt;</code>. When active, the group header shows
      <strong>+ (Add Tab)</strong> and <strong>◫ (Split Right)</strong>.
    </p>
    <p style="margin: 0; font-size: 12px; opacity: 0.65">
      Compare the header buttons on the left and right panels (
      <code>{{ props.groupId }}</code>), or drag both tabs into one group to
      watch them swap automatically.
    </p>
  </div>
</template>
