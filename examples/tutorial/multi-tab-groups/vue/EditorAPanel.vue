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
  <div style="padding: 20px">
    <h3>{{ props.viewSchema?.title || props.viewId }}</h3>
    <ul>
      <li>
        Props: <code>viewId: {{ props.viewId }}</code> · <code>closable: {{ String(props.viewSchema?.closable !== false) }}</code>
      </li>
      <li>Multi-tab array shorthand: <code>['editor-a', 'editor-b']</code></li>
      <li>
        Uses a custom SVG path (<code>icon: '../favicon.svg'</code>) for the tab
        icon
      </li>
      <li>
        Click tab headers to switch tabs, or drag any tab header to reorder or
        split groups
      </li>
    </ul>

    <h4 style="margin-top: 20px; margin-bottom: 8px">
      Built-in <code>RedDokiaIcons</code> ({{ iconNames.length }})
    </h4>
    <div
      style="
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 8px;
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
          padding: 6px 10px;
          border: 1px solid var(--rd-border);
          border-radius: 6px;
          font-size: 14px;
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
