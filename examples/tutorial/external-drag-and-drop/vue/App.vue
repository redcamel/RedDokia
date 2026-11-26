<script setup lang="ts">
/**
 * [EN] Demonstrates dragging external palette chips via `startExternalDrag` and dropping HTML5 / OS files via `onExternalNativeDrop` in Vue 3.
 * [KO] Vue 3에서 외부 팔레트 칩 드래그(`startExternalDrag`)와 HTML5 / OS 파일 드롭(`onExternalNativeDrop`)을 시연합니다.
 */
import { ref } from 'vue';
import { RedDokia, type RedDokiaVueExpose } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
const seq = ref(2);
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <header
      style="
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        border-bottom: 1px solid var(--rd-border);
        background: var(--rd-group-header-bg);
      "
    >
      <button
        type="button"
        style="cursor: grab"
        @pointerdown="
          (e) => {
            const n = seq++;
            dockRef?.startExternalDrag(e, {
              viewId: `widget-drag-${n}`,
              templateId: 'dropped-widget',
              title: `Dragged Widget #${n}`,
              params: {
                source: 'startExternalDrag',
                kind: 'Chart',
                label: `AnalyticsChart_${n}`,
              },
            });
          }
        "
      >
        ⋮⋮ Drag Widget: Chart
      </button>
      <button
        type="button"
        style="cursor: grab"
        @pointerdown="
          (e) => {
            const n = seq++;
            dockRef?.startExternalDrag(e, {
              viewId: `telemetry-drag-${n}`,
              templateId: 'dropped-widget',
              title: `Telemetry #${n}`,
              params: {
                source: 'startExternalDrag',
                kind: 'Telemetry',
                label: `NodeMetrics_${n}`,
              },
            });
          }
        "
      >
        ⋮⋮ Drag Widget: Telemetry
      </button>
      <div
        draggable="true"
        style="
          cursor: grab;
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px dashed var(--rd-accent);
          font-size: 12px;
          user-select: none;
        "
        @dragstart="(e) => e.dataTransfer?.setData('text/plain', 'Asset_Scene.glb')"
      >
        📄 Drop File / Asset
      </div>
    </header>

    <div style="flex: 1; min-height: 0">
      <RedDokia
        ref="dockRef"
        :views="viewsSchema"
        :layout="layoutSchema"
        :on-external-native-drop="
          ({ files, dataTransfer }) => {
            const n = seq++;
            if (files.length > 0) {
              return files.map((file, idx) => ({
                viewId: `native-file-${n}-${idx}`,
                templateId: 'dropped-widget',
                title: file.name,
                params: {
                  source: 'OS File Drop',
                  kind: file.type || 'application/octet-stream',
                  label: file.name,
                  sizeKb: Math.max(1, Math.round(file.size / 1024)),
                },
              }));
            }
            const label = dataTransfer?.getData('text/plain') || `NativeAsset_${n}`;
            return {
              viewId: `native-asset-${n}`,
              templateId: 'dropped-widget',
              title: `${label} #${n}`,
              params: {
                source: 'HTML5 Drag & Drop',
                kind: 'Asset',
                label,
              },
            };
          }
        "
      />
    </div>
  </div>
</template>
