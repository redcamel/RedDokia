<!--
  [EN] Parameterized entity detail panel reading `params.entityName` and `params.hp` injected via `openView()`.
  [KO] `openView()` 호출 시 주입된 `params.entityName`과 `params.hp`를 읽어 표시하는 엔티티 상세 패널입니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSchema?.title ?? viewId }} (<code>{{ viewId }}</code>)</h3>
    <ul>
      <li>
        <code>params.entityName</code>:
        <strong>{{ params?.entityName ?? 'UnknownEntity' }}</strong>
      </li>
      <li>
        <code>params.hp</code>: <strong>{{ params?.hp ?? 100 }}</strong>
      </li>
    </ul>
    <pre>{{ JSON.stringify(params ?? {}, null, 2) }}</pre>
  </div>
</template>
