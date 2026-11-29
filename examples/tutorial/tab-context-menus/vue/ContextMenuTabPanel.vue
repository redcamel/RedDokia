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
  <div style="padding: 20px">
    <h3>{{ title }}</h3>
    <ul>
      <li v-if="hasViewMenu">
        Uses <code>viewSchema.tabContextMenu</code> (<code>mode: 'replace'</code>) — replaces built-in items with custom items only.
      </li>
      <li v-else>
        Uses global <code>tabContextMenu</code> (<code>append</code>) — adds custom items below the built-in menu.
      </li>
      <li>Right-click the tab header above to test this menu.</li>
      <li>
        <strong>Last action:</strong> <code>{{ lastAction }}</code>
      </li>
    </ul>
  </div>
</template>
