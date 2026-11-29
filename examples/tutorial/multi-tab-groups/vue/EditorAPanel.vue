<!--
  [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
  [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
import { RedDokiaIcons, getRedDokiaIconSvg } from 'reddokia';

const iconNames = Object.values(RedDokiaIcons);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ props.viewSchema?.title || props.viewId }}</h3>
    <p style="margin: 0 0 10px; opacity: 0.85">
      Stacked via multi-tab array shorthand <code>['editor-a', 'editor-b']</code>.
      Its tab icon loads an external URL path directly (<code>icon: '../favicon.svg'</code>).
    </p>
    <p style="margin: 0 0 14px; font-size: 14px; opacity: 0.65">
      Click tab headers to switch tabs, or drag any tab header to reorder or
      split groups.
    </p>

    <h4 style="margin: 0 0 8px; font-size: 13px; opacity: 0.8">
      Built-in <code>RedDokiaIcons</code> ({{ iconNames.length }})
    </h4>
    <div
      style="
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 6px;
      "
    >
      <div
        v-for="name in iconNames"
        :key="name"
        :title="`RedDokiaIcons.${name}`"
        style="
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 5px 8px;
          border: 1px solid var(--rd-border);
          border-radius: 6px;
          font-size: 13px;
        "
      >
        <span
          style="
            display: inline-flex;
            color: var(--rd-accent);
            flex-shrink: 0;
          "
          v-html="getRedDokiaIconSvg(name, 16)"
        />
        <code
          style="
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          "
        >
          {{ name }}
        </code>
      </div>
    </div>
  </div>
</template>
