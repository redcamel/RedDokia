<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();
const jsonText = ref('');
const status = ref('Auto-saved via storageKey="reddokia-tutorial-step15".');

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
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 15 · Persistence &amp; History
    </div>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        :disabled="!canUndo"
        @click="controller.undoLayout()"
      >
        ← Undo (Alt+Z)
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        :disabled="!canRedo"
        @click="controller.redoLayout()"
      >
        Redo (Alt+Shift+Z) →
      </button>
    </div>
    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="handleExport"
      >
        Export JSON
      </button>
      <button type="button" class="rd-panel-btn" @click="handleImport">
        Import JSON
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.resetLayout()"
      >
        Reset Layout
      </button>
    </div>
    <div class="rd-panel-mono-meta">{{ status }}</div>
    <textarea
      v-model="jsonText"
      placeholder='Click "Export JSON" to inspect serialized layout state...'
      style="
        flex: 1;
        box-sizing: border-box;
        padding: 10px 12px;
        border-radius: 8px;
        border: 1px solid var(--rd-border);
        background: var(--rd-panel-bg);
        color: var(--rd-text-main);
        font-family: var(--rd-font-mono);
        font-size: 12px;
        line-height: 1.5;
        resize: none;
        outline: none;
        min-height: 120px;
      "
    />
  </div>
</template>
