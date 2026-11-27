var e=`<script setup lang="ts">
import type { RedDokiaEmptyContentsRenderProps } from 'reddokia';

defineProps<RedDokiaEmptyContentsRenderProps>();
<\/script>

<template>
  <div style="padding: 24px; text-align: center">
    <h3>Contents Stage Stays Open</h3>
    <p>
      When all tabs in <code>contents</code> are closed, the workspace stays
      open and renders <code>renderEmptyContents</code>.
    </p>
    <div style="display: flex; gap: 8px; justify-content: center">
      <button type="button" @click="controller.openView('main-doc')">
        Reopen Document A
      </button>
      <button type="button" @click="controller.openView('readme-doc')">
        Reopen README.md
      </button>
    </div>
  </div>
</template>
`;export{e as default};