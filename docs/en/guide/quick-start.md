# 3-Minute Quick Start

::: tip Live Examples
- <a href="../../../examples/#quickstart" target="_self">STEP 01 · Hello World</a>
:::

## 1. Install

```bash
npm install reddokia
```

::: tip Automatic Style Injection
By default, `RedDokia` injects its required CSS into `<head>` automatically. For Strict CSP environments using static CSS bundling, see [Strict CSP & Production](./security-and-csp).
:::

## 2. Define a Shared Layout Schema (`layoutSchema.ts`)

The same `layoutSchema` works identically across React, Vue 3, Svelte 5, and Vanilla TS.
When `type` is omitted on a split object, it defaults to `'row'` (horizontal split), and a `string[]` array declares a tab group shorthand.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      ['explorer'],
      ['editor', 'preview'],
    ],
  },
};
```

## 3. Mount in Your Framework

Pass native framework components (`.tsx`, `.vue`, `.svelte`) or mount handlers directly in `views`. If `title` is omitted, RedDokia automatically formats `id` (`'explorer'` → `'Explorer'`).

::: code-group

```tsx [React]
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import ExplorerPanel from './ExplorerPanel';
import EditorPanel from './EditorPanel';
import PreviewPanel from './PreviewPanel';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', icon: RedDokiaIcons.Layout, component: ExplorerPanel },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.Layers, component: EditorPanel },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Terminal, component: PreviewPanel },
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
import ExplorerPanel from './ExplorerPanel.vue';
import EditorPanel from './EditorPanel.vue';
import PreviewPanel from './PreviewPanel.vue';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', icon: RedDokiaIcons.Layout, component: ExplorerPanel },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.Layers, component: EditorPanel },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Terminal, component: PreviewPanel },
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
  import ExplorerPanel from './ExplorerPanel.svelte';
  import EditorPanel from './EditorPanel.svelte';
  import PreviewPanel from './PreviewPanel.svelte';

  const views: RedDokiaViewSchema[] = [
    { id: 'explorer', icon: RedDokiaIcons.Layout, component: ExplorerPanel },
    { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.Layers, component: EditorPanel },
    { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Terminal, component: PreviewPanel },
  ];
</script>

<div style="width: 100vw; height: 100vh">
  <RedDokia {views} layout={layoutSchema} />
</div>
```

```ts [Vanilla TS]
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import ExplorerPanel from './ExplorerPanel';
import EditorPanel from './EditorPanel';
import PreviewPanel from './PreviewPanel';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', icon: RedDokiaIcons.Layout, component: ExplorerPanel },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.Layers, component: EditorPanel },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Terminal, component: PreviewPanel },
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
