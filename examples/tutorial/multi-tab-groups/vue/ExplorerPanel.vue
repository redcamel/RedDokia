<!--
  [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
  [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';
import folderTreeIcon from '../../../common/icons/folder-tree.svg?raw';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ props.viewSchema?.title || props.viewId }}</h3>
    <ul>
      <li>
        Props: <code>viewId: {{ props.viewId }}</code> · <code>closable: {{ String(props.viewSchema?.closable !== false) }}</code>
      </li>
      <li>Single-tab group shorthand: <code>['explorer']</code></li>
      <li>
        <code>closable: false</code> hides the tab close (<code>×</code>) button
      </li>
      <li>
        <code>icon: folderTreeIcon</code> renders a built-in tab icon
      </li>
      <li>
        <code>icon: '../favicon.svg'</code> (on <code>Editor A</code>) loads an
        external SVG path directly
      </li>
    </ul>
  </div>
</template>
