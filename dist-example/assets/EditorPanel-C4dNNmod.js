var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

<template>
  <!--
    [EN] Main editor panel ('editor') demonstrating declarative \`topBar\` (\`title\`, \`logoText\`, \`renderRight\`) and \`statusBar\` (\`renderRight\`) in \`layoutSchema\`.
    [KO] \`layoutSchema\`에 선언된 \`topBar\`(\`title\`, \`logoText\`, \`renderRight\`) 및 \`statusBar\`(\`renderRight\`) 설정을 설명하는 메인 에디터 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Editor ({{ Math.round(width) }} × {{ Math.round(height) }}px)</h3>
    <ul>
      <li>
        <code
          >topBar: { logoText: 'RD', title: 'RedDokia Studio', menus:
          topBarMenus, renderRight: TopBarRight }</code
        >
      </li>
      <li>
        <code>statusBar: { renderRight: StatusBarRight }</code> (active theme:
        <code>Theme: {{ layoutState.themeId }}</code>)
      </li>
    </ul>
  </div>
</template>
`;export{e as default};