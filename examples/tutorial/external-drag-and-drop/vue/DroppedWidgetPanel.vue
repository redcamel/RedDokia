<!--
  [EN] Displays payload metadata (`params`) injected when a widget is docked via `startExternalDrag()`.
  [KO] `startExternalDrag()`로 도킹된 위젯의 메타데이터(`params`)를 표시합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ viewSchema?.title ?? viewId }}</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      Docked from an external pointer drag via
      <code>controller.startExternalDrag()</code> using
      <code>templateId: 'dropped-widget'</code>. The injected
      <code>params</code> payload is shown below.
    </p>
    <pre
      style="
        margin: 0 0 12px;
        padding: 10px 12px;
        border-radius: 6px;
        border: 1px solid var(--rd-border);
        background: var(--rd-group-header-bg);
        color: var(--rd-text-main);
        font-size: 13px;
        line-height: 1.5;
        overflow: auto;
      "
    >{{ JSON.stringify(params ?? {}, null, 2) }}</pre>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try pressing and dragging <strong>Chart Widget</strong> from the top bar
      onto any edge or center docking zone to spawn more tabs.
    </p>
  </div>
</template>
