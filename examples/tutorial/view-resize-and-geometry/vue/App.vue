<!--
  [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
  [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
-->
<script setup lang="ts">
import { ref } from 'vue';
import { RedDokia, type RedDokiaResizeEvent } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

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
        font-size: 12px;
      "
    >
      <span>
        <code>onViewResize(events)</code> — 1-frame batched payload
      </span>
      <pre
        style="
          margin: 0;
          padding: 8px 12px;
          border-radius: 6px;
          background: rgba(9, 12, 18, 0.78);
          border: 1px solid var(--rd-border);
          font-size: 11.5px;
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
