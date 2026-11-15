<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <div class="rd-panel-row">
        <strong class="rd-panel-subheading">{{ viewSpec?.title ?? viewId }}</strong>
        <span class="rd-panel-badge">{{ viewId }}</span>
      </div>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.setViewDirty(viewId, !viewSpec?.dirty)"
      >
        Dirty: {{ viewSpec?.dirty ? 'ON' : 'OFF' }}
      </button>
    </div>

    <div class="rd-panel-mono-card">
      entityName: <strong>{{ params?.entityName ?? 'UnknownEntity' }}</strong> ·
      HP: <strong>{{ params?.hp ?? 100 }}</strong>
    </div>

    <pre
      style="
        padding: 12px 14px;
        border-radius: 8px;
        background: var(--rd-panel-bg);
        border: 1px solid var(--rd-border);
        font-family: var(--rd-font-mono);
        font-size: 12px;
        line-height: 1.6;
        margin: 0;
        overflow: auto;
      "
    >{{ JSON.stringify(params ?? {}, null, 2) }}</pre>
  </div>
</template>
