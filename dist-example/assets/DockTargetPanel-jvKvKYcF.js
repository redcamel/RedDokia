var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <div style="padding: 20px">
    <h3>Dock Target</h3>
    <ul>
      <li>
        Drag <code>Stateful Counter</code> here to verify zero-unmount across
        splits
      </li>
      <li>
        Or detach this right column into a floating window via
        <code>floatView()</code>
      </li>
    </ul>
    <button
      type="button"
      @click="
        controller.floatView('dock-target', {
          left: 140,
          top: 90,
          width: 300,
          height: 200,
        })
      "
    >
      Float "Dock Target"
    </button>
  </div>
</template>
`;export{e as default};