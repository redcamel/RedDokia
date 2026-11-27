var e=`<script setup lang="ts">
/**
 * [EN] Combines \`storageKey\` auto-save and \`exportLayoutJson()\` / \`importLayoutJson()\` in Vue 3.
 * [KO] Vue 3에서 \`storageKey\` 자동 영속화와 JSON 스냅샷 내보내기/불러오기를 시연합니다.
 */
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';
<\/script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    storageKey="reddokia-tutorial-persistence-v1"
  />
</template>
`;export{e as default};