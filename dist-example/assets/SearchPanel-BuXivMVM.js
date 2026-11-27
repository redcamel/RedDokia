var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <!--
    [EN] Left-top EdgeBar tool window ('search') registered in \`leftTopEdgeBar\`.
    [KO] \`leftTopEdgeBar\`의 두 번째 아이콘으로 등록된 검색 툴 윈도우입니다.
  -->
  <div style="padding: 20px">
    <h3>Search</h3>
    <ul>
      <li>Slot: <code>leftTopEdgeBar</code></li>
      <li>Size: {{ Math.round(width) }} × {{ Math.round(height) }}px</li>
      <li>Switch between Explorer and Search from the top-left EdgeBar rail</li>
    </ul>
  </div>
</template>
`;export{e as default};