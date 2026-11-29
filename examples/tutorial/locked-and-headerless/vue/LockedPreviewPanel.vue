<!--
  [EN] Tracks and toggles live `showHeader` and `locked` flags of its host group via `geometry` and `controller`.
  [KO] `geometry`와 `controller`를 통해 현재 그룹의 `showHeader`·`locked` 상태를 실시간 표시하고 토글합니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();

const targetGroupId = computed(() => props.groupId ?? 'kiosk-preview');
const groupNode = computed(
  () => props.geometry.groupRects[targetGroupId.value]?.node
);
const showHeader = computed(() => groupNode.value?.showHeader !== false);
const locked = computed(() => Boolean(groupNode.value?.locked));

function toggleHeader() {
  props.controller.setGroupOptions(targetGroupId.value, {
    showHeader: !showHeader.value,
  });
}
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">Locked &amp; Headerless Preview</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      This group starts with <code>showHeader: false</code> and
      <code>locked: true</code> (live:
      <code>showHeader: {{ String(showHeader) }}</code> ·
      <code>locked: {{ String(locked) }}</code>). It hides the tab bar and
      blocks incoming drops or accidental closes.
    </p>
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
      <button type="button" @click="toggleHeader">
        {{ showHeader ? 'Hide Header' : 'Show Header' }}
      </button>
      <button
        type="button"
        @click="controller.toggleLockGroup(targetGroupId)"
      >
        {{ locked ? 'Unlock Group' : 'Lock Group' }}
      </button>
    </div>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Unlock the group, then drag the left tab here to see drops re-enabled.
    </p>
  </div>
</template>
