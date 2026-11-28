<!--
  [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
  [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ props.viewSchema?.title || props.viewId }}</h3>
    <ul>
      <li>
        Props: <code>viewId: {{ props.viewId }}</code> · <code>closable: {{ String(props.viewSchema?.closable !== false) }}</code>
      </li>
      <li>
        Stacked with <code>Editor A</code> in
        <code>['editor-a', 'editor-b']</code>
      </li>
      <li>
        Uses a built-in icon constant (<code>icon: sparklesIcon</code>)
      </li>
      <li>
        Drag this tab header onto another panel or edge to split into a new
        group
      </li>
    </ul>
  </div>
</template>
