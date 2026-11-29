<!--
  [EN] Compares global `tabContextMenu` (append) against per-view `viewSchema.tabContextMenu` (`mode: "replace"`).
  [KO] 전역 `tabContextMenu`(append)와 개별 뷰 `viewSchema.tabContextMenu`(`mode: "replace"`)를 비교합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const title = computed(() => props.viewSchema?.title ?? props.viewId);
const hasViewMenu = computed(() => Boolean(props.viewSchema?.tabContextMenu));
const lastAction = computed(
  () => (props.viewSchema?.params?.lastAction as string) || 'None yet'
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ title }}</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      <template v-if="hasViewMenu">
        This tab declares its own <code>viewSchema.tabContextMenu</code>
        (<code>{ mode: 'replace' }</code>). Right-clicking the tab replaces the
        built-in menu with custom items only.
      </template>
      <template v-else>
        This tab uses the global <code>tabContextMenu</code> prop on
        <code>&lt;RedDokia /&gt;</code> (<code>append</code> mode).
        Right-clicking the tab appends custom items below the built-in menu.
      </template>
    </p>
    <p style="margin: 0 0 8px; font-size: 14px; opacity: 0.65">
      Right-click the left and right tab headers above to compare the menus.
    </p>
    <p style="margin: 0; font-size: 13px; opacity: 0.75">
      <strong>Last action:</strong> <code>{{ lastAction }}</code>
    </p>
  </div>
</template>
