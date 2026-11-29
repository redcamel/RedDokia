<!--
  [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
  [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ props.viewSchema?.title || props.viewId }}</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      Grouped with <code>Problems</code> inside
      <code>{ children: ['console', 'problems'], activeViewId: 'problems' }</code>.
      Its tab icon uses the built-in <code>RedDokiaIcons.Terminal</code>
      constant.
    </p>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Switch between Console and Problems, or drag either tab out to form its
      own split.
    </p>
  </div>
</template>
