var e=`<script setup lang="ts">\r
/**\r
 * [EN] Mounts the Pinned Tabs (\`pinned\`), Dirty Indicator (\`dirty\`), Live Badges (\`badge\`), and Bulk Close (\`closeSavedViews\`) workspace in Vue 3.\r
 * [KO] Vue 3 환경에서 고정 탭(\`pinned\`), 미저장 도트(\`dirty\`), 실시간 배지(\`badge\`), 일괄 닫기(\`closeSavedViews\`) 워크스페이스를 렌더링합니다.\r
 */\r
import { RedDokia } from 'reddokia/vue';\r
import { layoutSchema } from '../layoutSchema';\r
import { viewsSchema } from './viewsSchema';\r
<\/script>\r
\r
<template>\r
  <RedDokia\r
    :views="viewsSchema"\r
    :layout="layoutSchema"\r
  />\r
</template>\r
`;export{e as default};