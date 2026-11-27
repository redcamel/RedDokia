var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <div style="padding: 16px; font-size: 13px; line-height: 1.6">
    <h3 style="margin: 0 0 8px">{{ viewSpec?.title || viewId }}</h3>
    <p style="margin: 0; opacity: 0.8">
      Use the custom <strong>+</strong> and <strong>◫</strong> buttons in the
      group header bar (<code>groupId: {{ groupId }}</code>) injected via
      <code>renderGroupActions</code>.
    </p>
  </div>
</template>
`;export{e as default};