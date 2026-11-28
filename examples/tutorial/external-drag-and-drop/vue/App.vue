<script setup lang="ts">
/**
 * [EN] Demonstrates dragging external palette widgets into any docking zone via `startExternalDrag()` in Vue 3.
 * [KO] Vue 3에서 외부 팔레트 위젯을 `startExternalDrag()`로 원하는 도킹 존에 바로 배치합니다.
 */
import { ref } from 'vue';
import { RedDokia, type RedDokiaVueExpose } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
const nextWidgetIndex = ref(2);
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
            const widgetIndex = nextWidgetIndex++;
            // [EN] Start a RedDokia pointer drag with live docking ghost & zone guides
            // [KO] 도킹 고스트와 드롭 영역 가이드를 띄우는 RedDokia 외부 포인터 드래그 시작
            dockRef?.startExternalDrag(e, {
              viewId: `widget-drag-${widgetIndex}`,
              templateId: 'dropped-widget',
              title: `Chart Widget #${widgetIndex}`,
              params: {
                source: 'startExternalDrag',
                kind: 'Chart',
                label: `AnalyticsChart_${widgetIndex}`,
              },
            });
          }
        "
      >
        ⋮⋮ Chart Widget (startExternalDrag)
      </button>
    </header>

    <div style="flex: 1; min-height: 0">
      <RedDokia ref="dockRef" :views="viewsSchema" :layout="layoutSchema" />
    </div>
  </div>
</template>
