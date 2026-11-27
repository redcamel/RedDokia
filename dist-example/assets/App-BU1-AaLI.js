var e=`<script setup lang="ts">
/**
 * [EN] Demonstrates tear-off floating windows (\`floatView\` / \`Alt + Drag\`) and zero-unmount state preservation in Vue 3.
 * [KO] Vue 3에서 플로팅 창 분리(\`floatView\` / \`Alt + 드래그\`)와 Zero-Unmount 컴포넌트 상태 보존을 시연합니다.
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