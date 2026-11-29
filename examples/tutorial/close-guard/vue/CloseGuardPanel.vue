<script setup lang="ts">
/**
 * [EN] Minimal panel comparing global `onBeforeCloseView` against per-view `viewSchema.onBeforeClose`.
 * [KO] 전역 `onBeforeCloseView`와 개별 뷰 `viewSchema.onBeforeClose` 동작을 비교하는 패널입니다.
 */
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const hasViewGuard = computed(
  () => typeof props.viewSchema?.onBeforeClose === 'function'
);
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSchema?.title ?? viewId }}</h3>
    <ul>
      <li v-if="hasViewGuard">
        Protected by <code>viewSchema.onBeforeClose</code> (overrides global guard)
      </li>
      <li v-else>
        Protected by global <code>onBeforeCloseView</code> (async <code>Promise&lt;boolean&gt;</code> modal)
      </li>
      <li>
        Click the tab close button (<code>×</code>) above to test this guard.
      </li>
    </ul>
  </div>
</template>
