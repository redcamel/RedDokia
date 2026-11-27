<!--
  [EN] Tracks live `showHeader` and `locked` flags of its host group via `geometry.groupRects[groupId]?.node`.
  [KO] `geometry.groupRects[groupId]?.node`로 현재 그룹의 `showHeader` 및 `locked` 상태를 실시간 추적합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();

// [EN] Read live group flags directly from the solved geometry node
// [KO] 현재 그룹 노드에서 `showHeader`와 `locked` 상태를 실시간으로 읽습니다
const groupNode = computed(() =>
  props.groupId ? props.geometry.groupRects[props.groupId]?.node : undefined
);
const showHeader = computed(() => groupNode.value?.showHeader !== false);
const locked = computed(() => Boolean(groupNode.value?.locked));
</script>

<template>
  <div style="padding: 20px">
    <h3>Locked &amp; Headerless Preview</h3>
    <ul>
      <li>
        Live state: <code>showHeader: {{ String(showHeader) }}</code> ·
        <code>locked: {{ String(locked) }}</code>
      </li>
      <li>
        <code>showHeader: false</code> — Hides the tab bar for chromeless kiosk
        or live preview areas.
      </li>
      <li>
        <code>locked: true</code> — Blocks incoming tab drops, tab drags, and
        accidental closes.
      </li>
    </ul>
  </div>
</template>
