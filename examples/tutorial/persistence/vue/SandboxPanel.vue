<!--
  [EN] Persists layouts automatically via `storageKey` and exports/restores snapshots via `exportLayoutJson()` / `importLayoutJson()`.
  [KO] `storageKey` 자동 저장과 `exportLayoutJson()` / `importLayoutJson()` 스냅샷 직렬화·복원을 시연합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSchema?.title ?? viewId }} (<code>{{ groupId }}</code>)</h3>
    <ul>
      <li>
        Drag this tab, resize splitters, or click below to record a layout
        snapshot in the Undo stack
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button
        type="button"
        @click="groupId && controller.splitGroup(groupId, 'vertical')"
      >
        Split Vertical
      </button>
      <button
        type="button"
        @click="controller.floatView(viewId)"
      >
        Float Tab
      </button>
    </div>
  </div>
</template>
