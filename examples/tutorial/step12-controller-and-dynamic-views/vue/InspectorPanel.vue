<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Inspector Panel</strong>
    <div class="rd-panel-mono-card">
      activeGroupId: <strong>{{ layoutState.activeGroupId }}</strong><br />
      focused: <strong>{{ layoutState.activeGroupId === groupId ? 'YES' : 'NO' }}</strong>
    </div>
    <div class="rd-panel-body">
      Use the external <code class="rd-panel-inline-code">&lt;header&gt;</code> toolbar or
      <code class="rd-panel-inline-code">focusAdjacentGroup()</code> to move focus across columns.
    </div>
    <button
      type="button"
      class="rd-panel-btn"
      @click="controller.focusAdjacentGroup('left')"
    >
      ← Focus Left Group
    </button>
  </div>
</template>
