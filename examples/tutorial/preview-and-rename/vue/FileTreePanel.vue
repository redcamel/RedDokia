<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();

const FILES = [
  { id: 'file-a', name: 'Document A' },
  { id: 'file-b', name: 'Document B' },
  { id: 'file-c', name: 'Document C' },
];
</script>

<template>
  <div style="padding: 20px">
    <h3>File Tree</h3>
    <ul>
      <li>
        <strong>1-Click</strong>: Open as italic preview (<code>preview: true</code>)
      </li>
      <li>
        <strong>2-Click</strong>: Keep open permanently
      </li>
    </ul>
    <div style="display: flex; flex-direction: column; gap: 8px">
      <button
        v-for="file in FILES"
        :key="file.id"
        type="button"
        style="text-align: left"
        @click="controller.openView(file.id, { targetGroupId: 'contents', preview: true })"
        @dblclick="
          () => {
            controller.openView(file.id, { targetGroupId: 'contents', preview: false });
            controller.promotePreviewView(file.id);
          }
        "
      >
        {{ file.name }}
      </button>
    </div>
  </div>
</template>
