<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const title = computed(() => props.viewSpec?.title ?? props.viewId);
const menuPattern = computed(
  () =>
    (props.viewSpec?.params?.menuPattern as string) ||
    'Global getTabContextMenuItems'
);
const lastAction = computed(
  () =>
    (props.viewSpec?.params?.lastAction as string) ||
    'Right-click a tab header above to run a custom action'
);
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ title }}</h3>
    <p>
      Right-click each tab header above to compare
      <strong>global</strong> vs <strong>per-view</strong> context menus.
    </p>
    <ul>
      <li>
        <strong>Tab ID:</strong> <code>{{ viewId }}</code>
      </li>
      <li>
        <strong>Menu Pattern:</strong> <code>{{ menuPattern }}</code>
      </li>
      <li>
        <strong>Last Context Menu Action:</strong> <code>{{ lastAction }}</code>
      </li>
    </ul>
  </div>
</template>
