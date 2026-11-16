<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Explorer</h3>
    <ul>
      <li>
        Slot: <code>left</code> ({{ Math.round(width) }} × {{ Math.round(height) }}px)
      </li>
      <li>
        <code>closable: false</code> hides the tab close (<code>×</code>) button
      </li>
      <li>
        <code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.openView('editor-a')">
        Focus Editor A
      </button>
      <button type="button" @click="controller.openView('editor-b')">
        Focus Editor B
      </button>
    </div>
  </div>
</template>
