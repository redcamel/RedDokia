<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const headerVisible = ref(false);

function toggleHeader() {
  headerVisible.value = !headerVisible.value;
  props.controller.setGroupOptions('kiosk-preview', {
    showHeader: headerVisible.value,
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
        Toggle Right Header ({{ headerVisible ? 'SHOWN' : 'HIDDEN' }})
      </button>
      <button
        type="button"
        @click="controller.toggleGroupLock('kiosk-preview')"
      >
        Toggle Right Lock
      </button>
    </div>
  </div>
</template>
