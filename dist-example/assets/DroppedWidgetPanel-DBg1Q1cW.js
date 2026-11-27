var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <div style="padding: 20px">
    <h3>
      {{ viewSpec?.title ?? viewId }} (<code>{{ viewId }}</code>)
    </h3>
    <ul>
      <li>
        Source: <strong>{{ String(params?.source ?? 'Unknown') }}</strong>
      </li>
      <li>
        Kind: <strong>{{ String(params?.kind ?? 'Widget') }}</strong>
      </li>
      <li>
        Label: <strong>{{ String(params?.label ?? viewId) }}</strong>
      </li>
      <li v-if="params?.sizeKb !== undefined">
        Size: <strong>{{ String(params.sizeKb) }} KB</strong>
      </li>
    </ul>
    <pre>{{ JSON.stringify(params ?? {}, null, 2) }}</pre>
  </div>
</template>
`;export{e as default};