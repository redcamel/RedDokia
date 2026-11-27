var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <!--
    [EN] Bottom tool panel ('terminal') docked in \`bottomLeftEdgeBar\`.
    [KO] \`bottomLeftEdgeBar\` 슬롯에 배치된 하단 터미널 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Terminal</h3>
    <ul>
      <li>Slot: <code>bottomLeftEdgeBar</code></li>
      <li>Viewport: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
    </ul>
  </div>
</template>
`;export{e as default};