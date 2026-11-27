var e=`<script setup lang="ts">
/**
 * [EN] Mounts the workbench shell configured via \`layoutSchema\` (\`topBar\` & \`statusBar\`) in Vue 3.
 * [KO] Vue 3 환경에서 \`layoutSchema\`에 선언된 \`topBar\` 및 \`statusBar\` 구성을 렌더링합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';
<\/script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
  />
</template>
`;export{e as default};