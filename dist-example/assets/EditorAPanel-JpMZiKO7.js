var e=`<script setup lang="ts">
import { RedDokiaIcons, getRedDokiaIconSvg } from 'reddokia';

const iconNames = Object.values(RedDokiaIcons);
<\/script>

<template>
  <div style="padding: 20px">
    <h3>Editor A</h3>
    <ul>
      <li>Multi-tab array shorthand: <code>['editor-a', 'editor-b']</code></li>
      <li>
        Uses a custom SVG path (<code>icon: '/favicon.svg'</code>) for the tab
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
        :title="\`RedDokiaIcons.\${name}\`"
        style="
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          border: 1px solid var(--rd-border);
          border-radius: 6px;
          font-size: 12px;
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
`;export{e as default};