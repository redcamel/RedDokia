<!--
  [EN] Persists layouts automatically via `storageKey` and exports/restores snapshots via `exportLayoutJson()` / `importLayoutJson()`.
  [KO] `storageKey` 자동 저장과 `exportLayoutJson()` / `importLayoutJson()` 스냅샷 직렬화·복원을 시연합니다.
-->
<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const jsonText = ref('');
const status = ref('Auto-saved via storageKey="reddokia-tutorial-persistence-v1".');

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
  const isRestored = props.controller.importLayoutJson(jsonText.value);
  status.value = isRestored
    ? 'Restored snapshot via importLayoutJson()!'
    : 'Invalid JSON.';
}
</script>

<template>
  <div
    style="
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 20px;
      box-sizing: border-box;
    "
  >
    <h3 style="margin-top: 0">Persistence Studio</h3>
    <ul>
      <li>
        <code>storageKey="reddokia-tutorial-persistence-v1"</code> auto-saves to
        <code>localStorage</code>
      </li>
      <li>{{ status }}</li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="handleExport">Export JSON</button>
      <button type="button" @click="handleImport">Import JSON</button>
      <button type="button" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
    <textarea
      v-model="jsonText"
      placeholder='Click "Export JSON" to inspect serialized layout state...'
      style="
        flex: 1;
        min-height: 160px;
        width: 100%;
        box-sizing: border-box;
        margin-top: 12px;
        resize: none;
        font-family: var(--rd-font-mono, monospace);
        font-size: 13px;
        line-height: 1.5;
      "
    />
  </div>
</template>
