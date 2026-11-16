<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const jsonText = ref('');
const status = ref('Auto-saved via storageKey="reddokia-tutorial-persistence".');

const canUndo = computed(() => {
  void props.layoutState;
  return props.controller.canUndo();
});
const canRedo = computed(() => {
  void props.layoutState;
  return props.controller.canRedo();
});

function handleExport() {
  const exported = props.controller.exportLayoutJson();
  jsonText.value = exported;
  status.value = `Exported ${exported.length} chars. Move tabs, then click Import!`;
}

function handleImport() {
  if (!jsonText.value.trim()) {
    status.value = 'Click "Export JSON" first to capture a snapshot.';
    return;
  }
  const ok = props.controller.importLayoutJson(jsonText.value);
  status.value = ok
    ? 'Restored snapshot via importLayoutJson()!'
    : 'Invalid JSON.';
}
</script>

<template>
  <div style="padding: 20px">
    <h3>Persistence Studio</h3>
    <ul>
      <li>
        <code>storageKey="reddokia-tutorial-persistence"</code> auto-saves to
        <code>localStorage</code>
      </li>
      <li>{{ status }}</li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button
        type="button"
        :disabled="!canUndo"
        @click="controller.undoLayout()"
      >
        ← Undo (Alt+Z)
      </button>
      <button
        type="button"
        :disabled="!canRedo"
        @click="controller.redoLayout()"
      >
        Redo (Alt+Shift+Z) →
      </button>
      <button type="button" @click="handleExport">Export JSON</button>
      <button type="button" @click="handleImport">Import JSON</button>
      <button type="button" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
    <textarea
      v-model="jsonText"
      rows="6"
      placeholder='Click "Export JSON" to inspect serialized layout state...'
      style="width: 100%; box-sizing: border-box; margin-top: 10px"
    />
  </div>
</template>
