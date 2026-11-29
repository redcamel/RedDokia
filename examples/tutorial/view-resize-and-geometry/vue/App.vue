<!--
  [EN] Demonstrates receiving batched `onViewResize(events)` telemetry (size, coordinates, and host DOM `element`) outside RedDokia alongside panel-level geometry props.
  [KO] RedDokia 외부 호스트에서 실시간 `onViewResize(events)`(크기·좌표·호스트 DOM `element`)를 수신하고 패널 내부 지오메트리와 동기화하는 예제입니다.
-->
<script setup lang="ts">
import { ref } from 'vue';
import { RedDokia, type RedDokiaResizeEvent } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Receive a 1-frame batched viewId-keyed map (size, coords, host DOM `element`) outside RedDokia
// [KO] RedDokia 외부 호스트에서 변경된 뷰의 크기·좌표·호스트 DOM(`element`)을 실시간으로 수신
const resizeEvents = ref<Readonly<Record<string, RedDokiaResizeEvent>>>({});
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <header
      style="
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 14px;
        border-bottom: 1px solid var(--rd-border);
        background: var(--rd-group-header-bg);
        font-size: 14px;
      "
    >
      <span>
        <strong>External Host</strong> · <code>onViewResize(events)</code> — 1-frame batched payload delivered outside RedDokia
      </span>
      <pre
        style="
          margin: 0;
          padding: 8px 12px;
          border-radius: 6px;
          background: var(--rd-panel-bg);
          color: var(--rd-text-main);
          border: 1px solid var(--rd-border);
          font-size: 13px;
          line-height: 1.5;
          white-space: pre;
          overflow-x: auto;
        "
      >{{
        Object.keys(resizeEvents).length > 0
          ? `{\n${Object.entries(resizeEvents)
              .map(
                ([vid, evt]) =>
                  `  "${vid}": { viewId: "${evt.viewId}", groupId: "${evt.groupId}", left: ${Math.round(evt.left)}, top: ${Math.round(evt.top)}, width: ${Math.round(evt.width)}, height: ${Math.round(evt.height)}, element: ${evt.element ? `<${evt.element.tagName.toLowerCase()}.${evt.element.className}>` : 'null'} }`
              )
              .join(',\n')}\n}`
          : 'Drag the center sash to inspect the batched onViewResize payload'
      }}</pre>
    </header>
    <div style="flex: 1; min-height: 0">
      <RedDokia
        :views="viewsSchema"
        :layout="layoutSchema"
        @view-resize="(events) => (resizeEvents = events)"
      />
    </div>
  </div>
</template>
