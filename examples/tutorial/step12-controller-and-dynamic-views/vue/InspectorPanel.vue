<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Inspector Panel</h3>
    <ul>
      <li>
        <code>activeGroupId</code>: <strong>{{ layoutState.activeGroupId }}</strong>
      </li>
      <li>
        Group focused:
        <strong>{{ layoutState.activeGroupId === groupId ? 'YES' : 'NO' }}</strong>
      </li>
      <li>
        Use the external <code>&lt;header&gt;</code> toolbar or
        <code>focusAdjacentGroup()</code> to move focus across columns
      </li>
    </ul>
    <button
      type="button"
      @click="controller.focusAdjacentGroup('left')"
    >
      ← Focus Left Group
    </button>
  </div>
</template>
