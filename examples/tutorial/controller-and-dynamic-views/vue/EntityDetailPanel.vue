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
    <button
      type="button"
      @click="controller.setViewDirty(viewId, !viewSchema?.dirty)"
    >
      Dirty: {{ viewSchema?.dirty ? 'ON' : 'OFF' }}
    </button>
  </div>
</template>
