<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` via Vue `<Teleport>` portal
// [KO] Vue `<Teleport>` 포털을 통해 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const jsonText = ref('');
const status = ref('Click "Export JSON" to capture current layout snapshot.');

// [EN] Serialize current layout state into a formatted JSON string
// [KO] 현재 레이아웃 상태를 포맷된 JSON 문자열로 직렬화
function handleExport() {
  const exported = props.controller.exportLayoutJson();
  jsonText.value = exported;
  status.value = `Exported ${exported.length} chars. Rearrange panels, then click "Import JSON"!`;
}

// [EN] Restore layout state from the JSON snapshot string
// [KO] JSON 스냅샷 문자열로부터 레이아웃 상태 복원
function handleImport() {
  if (!jsonText.value.trim()) {
    status.value = 'Export or paste valid snapshot JSON first.';
    return;
  }
  const ok = props.controller.importLayoutJson(jsonText.value);
  status.value = ok
    ? 'Snapshot restored via importLayoutJson()!'
    : 'Invalid snapshot JSON.';
}
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 26 · Lossless JSON Snapshot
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
        Reset Default
      </button>
    </div>
    <div class="rd-panel-mono-meta">{{ status }}</div>
    <textarea
      v-model="jsonText"
      placeholder='{ "__reddokiaSnapshot": true, ... }'
      style="flex:1;box-sizing:border-box;padding:14px 16px;border-radius:10px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-text-main);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;resize:none;outline:none;min-height:160px;"
    />
  </div>
</template>
