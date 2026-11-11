<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` prop via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 제어 API(`controller`)를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' },
];
</script>

<template>
  <div class="rd-panel-root rd-panel-root--alt">
    <div class="rd-panel-mono-meta">
      1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN
    </div>
    <div class="rd-panel-col">
      <!--
        [EN] Single-click opens as preview; double-click promotes to permanent tab
        [KO] 단일 클릭 시 프리뷰로 열고, 더블 클릭 시 영구 탭으로 승격
      -->
      <button
        v-for="file in FILES"
        :key="file.id"
        type="button"
        style="padding: 8px 14px; border-radius: 8px; font-size: 13px; cursor: pointer; background: var(--rd-group-header-bg); color: var(--rd-text-main); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); min-height: 36px; text-align: left; font-weight: 500"
        @click="controller.openView(file.id, { targetGroupId: 'prev-editor-stage', preview: true })"
        @dblclick="() => {
          controller.openView(file.id, { targetGroupId: 'prev-editor-stage', preview: false });
          controller.promotePreviewView(file.id);
        }"
      >
        {{ file.name }}
      </button>
    </div>
  </div>
</template>
