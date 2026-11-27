var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <div style="padding: 20px">
    <h3>Visibility Pause Test</h3>
    <ul>
      <li>
        While this tab is active, <code>Live Canvas</code> receives
        <code>isActive: false</code> and pauses its
        <code>requestAnimationFrame</code> loop automatically.
      </li>
      <li>
        Switch back to <strong>Live Canvas</strong> to confirm the wave resumes
        from the exact paused frame without remounting.
      </li>
      <li>
        Current panel size:
        <strong>{{ Math.round(width) }} × {{ Math.round(height) }}px</strong>
      </li>
    </ul>
  </div>
</template>
`;export{e as default};