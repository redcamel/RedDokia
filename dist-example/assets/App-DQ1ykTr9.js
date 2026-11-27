var e=`<script setup lang="ts">
/**
 * [EN] Mounts an IDE workspace with peripheral EdgeBar tool sidebars (\`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`) in Vue 3.
 * [KO] Vue 3 환경에서 \`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`로 선언한 외곽 툴 윈도우 사이드바를 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
<\/script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
  />
</template>
`;export{e as default};