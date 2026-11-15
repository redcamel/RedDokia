<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();
const isDirty = computed(() => Boolean(props.viewSpec?.dirty));
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <span
        class="rd-panel-badge rd-panel-pill"
        :class="isDirty ? 'rd-panel-badge--teal' : ''"
      >
        {{ isDirty ? 'dirty: true (Protected)' : 'dirty: false (Immediate Close)' }}
      </span>
    </div>

    <ul class="rd-panel-list">
      <li>
        Click the tab close button (● / ×), middle-click the tab, or click
        <strong>Attempt Close Tab</strong> below
      </li>
      <li>
        Unsaved (<code class="rd-panel-inline-code">dirty: true</code>) tabs
        intercept closure via an async
        <code class="rd-panel-inline-code">Promise&lt;boolean&gt;</code> in
        <code class="rd-panel-inline-code">onBeforeCloseView</code>
      </li>
    </ul>

    <div class="rd-panel-row">
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.setViewDirty(viewId, !isDirty)"
      >
        Toggle Dirty ({{ isDirty ? 'Mark Saved' : 'Mark Unsaved' }})
      </button>
      <button
        type="button"
        class="rd-panel-btn rd-panel-btn--primary"
        @click="controller.closeView(viewId)"
      >
        Attempt Close Tab
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.resetLayout()"
      >
        Reopen All
      </button>
    </div>
  </div>
</template>
