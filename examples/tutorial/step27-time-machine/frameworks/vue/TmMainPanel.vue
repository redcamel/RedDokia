<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` and `groupId` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 제어 API(`controller`)와 `groupId`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 27 · Layout Time Machine (Undo / Redo)
    </div>
    <div class="rd-panel-mono-card">
      canUndoLayout(): <strong>{{ String(controller.canUndoLayout()) }}</strong>
      · canRedoLayout():
      <strong>{{ String(controller.canRedoLayout()) }}</strong>
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Mutate layout tree by splitting or toggling the left sidebar
        [KO] 그룹 분할 또는 좌측 사이드바 토글로 레이아웃 히스토리 스냅샷 생성
      -->
      <button
        type="button"
        class="rd-panel-btn"
        @click="groupId && controller.splitGroup(groupId, 'horizontal')"
      >
        splitGroup('horizontal')
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.toggleLeftColumn()"
      >
        toggleLeftColumn()
      </button>
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Step backward and forward through layout history snapshots
        [KO] 레이아웃 히스토리 스냅샷 이전(Undo) 및 이후(Redo) 이동
      -->
      <button
        type="button"
        :disabled="!controller.canUndoLayout()"
        class="rd-panel-btn"
        :style="
          controller.canUndoLayout()
            ? undefined
            : 'color:var(--rd-text-muted);opacity:0.5;cursor:not-allowed;'
        "
        @click="controller.undoLayout()"
      >
        ← undoLayout() (Alt+Z)
      </button>
      <button
        type="button"
        :disabled="!controller.canRedoLayout()"
        class="rd-panel-btn"
        :style="
          controller.canRedoLayout()
            ? undefined
            : 'color:var(--rd-text-muted);opacity:0.5;cursor:not-allowed;'
        "
        @click="controller.redoLayout()"
      >
        redoLayout() (Alt+Shift+Z) →
      </button>
    </div>
  </div>
</template>
