# 3-Minute Quick Start

> <a href="../../../examples/#quickstart" target="_self">Run in Interactive Playground (<code>STEP 01 · Hello World</code>)</a>

## 1. Install

```bash
npm install reddokia
```

::: tip Automatic Style Injection
By default, `RedDokia` injects its required CSS into `<head>` automatically. For Strict CSP environments using static CSS bundling, see [Strict CSP & Production](./security-and-csp).
:::

---

## 2. Define a Shared Layout Schema (`layoutSchema.ts`)

The exact same `layoutSchema` works identically in **React, Vue 3, Svelte 5, and Vanilla TS**.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    orientation: 'horizontal',
    children: [
      { id: 'left-group', size: 35, views: ['explorer'] },
      { id: 'main-group', size: 65, views: ['editor', 'preview'] },
    ],
  },
};
```

---

## 3. Mount in Your Framework

::: code-group

```tsx [React]
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: () => <div>Explorer</div> },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: () => <div>Editor</div> },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: () => <div>Preview</div> },
];

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia views={views} layout={layoutSchema} />
    </div>
  );
}
```

```vue [Vue 3]
<script setup lang="ts">
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: (el) => { el.textContent = 'Explorer'; } },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: (el) => { el.textContent = 'Editor'; } },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: (el) => { el.textContent = 'Preview'; } },
];
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia :views="views" :layout="layoutSchema" />
  </div>
</template>
```

```svelte [Svelte 5]
<script lang="ts">
  import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';

  const views: RedDokiaViewSchema[] = [
    { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: (el) => { el.textContent = 'Explorer'; } },
    { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: (el) => { el.textContent = 'Editor'; } },
    { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: (el) => { el.textContent = 'Preview'; } },
  ];
</script>

<div style="width: 100vw; height: 100vh">
  <RedDokia {views} layout={layoutSchema} />
</div>
```

```ts [Vanilla TS]
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import { layoutSchema } from './layoutSchema';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: (el) => { el.textContent = 'Explorer'; } },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: (el) => { el.textContent = 'Editor'; } },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: (el) => { el.textContent = 'Preview'; } },
];

const dock = new RedDokia(document.getElementById('app')!, {
  views,
  layout: layoutSchema,
});
```

:::

::: warning Explicit Host Height Required
`RedDokia` fills `100% × 100%` of its host container. Ensure the parent element has an explicit height (e.g., `height: 100vh` or `flex: 1; min-height: 0`).
:::
