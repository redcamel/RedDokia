var e=`<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
const count = ref(1);
<\/script>

<template>
  <div style="padding: 20px">
    <h3>Monitor A</h3>
    <ul>
      <li>
        Live counter: <strong>{{ count }}</strong>
      </li>
      <li>
        State stays intact when popped out via <code>popoutView()</code> and
        docked back
      </li>
    </ul>
    <button type="button" @click="count++">
      Increment (+1) — Preserved Across OS Window
    </button>
  </div>
</template>
`;export{e as default};