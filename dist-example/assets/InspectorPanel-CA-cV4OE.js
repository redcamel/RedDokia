var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <div style="padding: 20px">
    <h3>Inspector</h3>
    <ul>
      <li>
        <code>activeGroupId</code>: <strong>{{ layoutState.activeGroupId }}</strong>
      </li>
      <li>
        Group focused:
        <strong>{{ layoutState.activeGroupId === groupId ? 'YES' : 'NO' }}</strong>
      </li>
      <li>
        Use the external <code>&lt;header&gt;</code> toolbar or the button below to
        control group focus.
      </li>
    </ul>
    <button
      type="button"
      @click="controller.openView('entity-template', { targetGroupId: 'contents' })"
    >
      Focus Contents
    </button>
  </div>
</template>
`;export{e as default};