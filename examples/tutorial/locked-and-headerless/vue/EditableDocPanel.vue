<!--
  [EN] Uses `locked: true` to block drops/closes and `showHeader: false` for chromeless canvas/preview panels.
  [KO] `locked: true`로 탭 이동·닫기를 잠그고, `showHeader: false`로 탭 바 없는 순수 뷰포트를 구성합니다.
-->
<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const isHeaderVisible = ref(false);

function toggleHeader() {
  const shouldShowHeader = !isHeaderVisible.value;
  isHeaderVisible.value = shouldShowHeader;
  props.controller.setGroupOptions('kiosk-preview', {
    showHeader: shouldShowHeader,
  });
}
</script>

<template>
  <div style="padding: 20px">
    <h3>Editable Group</h3>
    <p>
      Try dragging this tab over the right preview panel — drops are blocked
      while <code>locked: true</code> is active.
    </p>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="toggleHeader">
        Toggle Right Header ({{ isHeaderVisible ? 'SHOWN' : 'HIDDEN' }})
      </button>
      <button
        type="button"
        @click="controller.toggleLockGroup('kiosk-preview')"
      >
        Toggle Right Lock
      </button>
    </div>
  </div>
</template>
