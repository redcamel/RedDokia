<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `layoutState`, `controller`, and `groupId` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `layoutState`, `controller`, `groupId`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 25 · Auto Persistence &amp; Schema Version
    </div>
    <div class="rd-panel-mono-card">
      Active Version: <strong>{{ layoutState.version ?? 'default' }}</strong> ·
      Group: <strong>{{ groupId }}</strong>
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Split current group horizontally (automatically persisted to localStorage)
        [KO] 현재 그룹을 우측으로 수평 분할 (변경 사항은 localStorage에 자동 저장됨)
      -->
      <button
        type="button"
        class="rd-panel-btn"
        @click="groupId && controller.splitGroup(groupId, 'horizontal')"
      >
        Split Right (Persisted!)
      </button>
      <!--
        [EN] Float the Scratchpad tab into a Z-index window (also persisted)
        [KO] Scratchpad 탭을 플로팅 창으로 분리 (플로팅 위치·크기도 자동 저장됨)
      -->
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.floatView('pers-notes', { width: 300, height: 200 })"
      >
        Float Scratchpad
      </button>
    </div>
    <div class="rd-panel-body">
      1. Resize or split panels and click
      <strong>Remount (Simulate Page Reload)</strong> —
      <code class="rd-panel-inline-code">localStorage</code> restores your exact
      layout.<br />
      2. Switch <code class="rd-panel-inline-code">storageVersion</code> between
      <code class="rd-panel-inline-code">v1</code> and
      <code class="rd-panel-inline-code">v2</code> — mismatched cache versions
      safely reset to <code class="rd-panel-inline-code">defaultLayout</code>!
    </div>
  </div>
</template>
