<!--
  [EN] Parameterized entity detail panel reading `params.entityName` and `params.hp` injected via `openView()`.
  [KO] `openView()` 호출 시 주입된 `params.entityName`과 `params.hp`를 읽어 표시하는 엔티티 상세 패널입니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ viewSchema?.title ?? viewId }}</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      Spawned from a reusable view template via
      <code>controller.openView(id, { templateId, params })</code>. The injected
      <code>params</code> payload is rendered below.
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
      Try clicking the toolbar buttons above to spawn more parameterized entity
      tabs or focus an existing one.
    </p>
  </div>
</template>
