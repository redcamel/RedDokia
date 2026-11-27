var e=`<script setup lang="ts">
/**
 * [EN] Mounts a 3-column workspace demonstrating \`fixed\`, \`minSize\`, \`maxSize\`, and \`snap\` in Vue 3.
 * [KO] Vue 3 환경에서 고정 폭(\`fixed\`), 최소/최대 크기(\`minSize\`, \`maxSize\`), 드래그 스냅 접기(\`snap\`)를 시연합니다.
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