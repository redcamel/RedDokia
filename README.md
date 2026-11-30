# <img alt="" src="./public/favicon.svg" height="36" align="top">&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="./public/logo-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./public/logo-light.svg"><img alt="RedDokia" src="./public/logo-dark.svg" height="36" align="top"></picture>

[![npm version](https://img.shields.io/npm/v/reddokia?color=F97316&label=npm)](https://www.npmjs.com/package/reddokia)
[![CI](https://github.com/redcamel/RedDokia/actions/workflows/ci.yml/badge.svg)](https://github.com/redcamel/RedDokia/actions/workflows/ci.yml)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-3574F0)](./package.json)
[![license](https://img.shields.io/badge/license-MIT-10B981)](./LICENSE)

**The Docking Engine for Modern Web Apps.**

Build desktop-class dockable workspaces with a few lines of declarative layout code for **React 18/19**, **Vue 3**, **Svelte 5**, and **Vanilla TS/JS**.  
Split, float, or pop out any panel to an external monitor without ever losing canvas or editor state.

- **npm Package**: https://www.npmjs.com/package/reddokia
- **Official Home & Live Demo**: https://redcamel.github.io/RedDokia/
- **Interactive Tutorials (20 Steps + 4 Showcases)**: https://redcamel.github.io/RedDokia/examples/
- **Documentation & API (EN)**: https://redcamel.github.io/RedDokia/docs/en/
- **Documentation & API (KO)**: https://redcamel.github.io/RedDokia/docs/ko/

[![RedDokia Studio Live Workbench — Click to try the live RedGPU 3D demo](https://github.com/user-attachments/assets/62026321-2b9e-4632-9427-5e1089788e0a)](https://redcamel.github.io/RedDokia/)

---

## Why RedDokia?

- **Declarative Layouts, Native Components**: Declare your layout structure in a few lines and plug in your existing React (`.tsx`), Vue 3 (`.vue`), Svelte 5 (`.svelte`), or Vanilla TS components as they are—no complex factory boilerplate required.
- **Zero-Unmount State Preservation**: Panels never unmount when split, moved, floated, or popped out to another monitor—keeping WebGPU/Three.js canvases, video playback, scroll positions, and form inputs alive.
- **6-Slot EdgeBar & IDE Workbench Shell**: Configure 6 collapsible sidebar slots (`leftTopEdgeBar` to `bottomRightEdgeBar`) around your main `contents` area, complete with built-in **TopBar** menus, **StatusBar**, group header actions, and tab context menus.
- **Zero-Config OS Pop-Outs**: Detach any panel into a native OS browser window with no extra HTML file needed—styles, themes, and favicons sync automatically, and closing the window safely re-docks the panel.
- **Persistence, Live Resize & Themes Built In**: Zero runtime dependencies (`~50 kB` gzip) with automatic scoped `.rd-*` style injection (plus Strict CSP support), `localStorage` auto-save (`storageKey`), JSON layout backup/restore, live panel resize detection (`onViewResize`), custom dark/light themes, and localization (`en` / `ko` / `ja`).

![Zero-Unmount Reparenting & 6-Slot EdgeBar Architecture](https://github.com/user-attachments/assets/2c4746c7-500e-4636-956a-38fbb9f2434e)

---

## Installation

Install `reddokia` from [npm](https://www.npmjs.com/package/reddokia):

```bash
npm install reddokia
```

Or import the pure ESM bundle directly in the browser without any build step (via CDN or GitHub Pages):

```html
<script type="module">
  // Latest version via jsDelivr CDN (npm)
  import { RedDokia, RedDokiaIcons } from 'https://cdn.jsdelivr.net/npm/reddokia/dist/reddokia.js';

  // Or pin a specific version (@1.0.1)
  // import { RedDokia, RedDokiaIcons } from 'https://cdn.jsdelivr.net/npm/reddokia@1.0.1/dist/reddokia.js';

  // Or directly from GitHub Pages
  // import { RedDokia, RedDokiaIcons } from 'https://redcamel.github.io/RedDokia/dist/reddokia.js';
</script>
```

> **Note**: Scoped `.rd-*` styles are automatically injected when you import `reddokia`. No extra CSS import is required unless your environment enforces a strict CSP (`import 'reddokia/style.css'`).

### Package Exports

| Entry Point | Target | Notes |
| :--- | :--- | :--- |
| `reddokia` | Vanilla TS / JS | Zero-dependency core engine (`~50 kB` gzip) |
| `reddokia/react` | React 18 / 19 | Zero-Unmount `createPortal` adapter |
| `reddokia/vue` | Vue 3 | Full `DefineComponent` Volar IDE types + `<Teleport>` |
| `reddokia/svelte` | Svelte 5 | Native `mount` / `unmount` + `SvelteMap` Runes reactivity |
| `reddokia/style.css` | Stylesheet | Optional static CSS bundle (auto-injected by default) |

---

## Quick Start

### 1. Declare Your Layout (`layoutSchema.ts`)

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: {
    logoText: 'RD',
    title: 'RedDokia Studio',
  },
  leftTopEdgeBar: { size: 240, children: ['explorer'] },
  contents: {
    children: [
      ['viewport'],
      ['editor', 'preview'],
    ],
  },
  rightTopEdgeBar: { size: 280, children: ['inspector'] },
  statusBar: true,
};
```

### 2. Plug In Your Components & Mount

#### React 18 / 19 (`reddokia/react`)

```tsx
import { RedDokia, type RedDokiaViewSchema } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import ExplorerPanel from './ExplorerPanel';
import ViewportPanel from './ViewportPanel';
import EditorPanel from './EditorPanel';
import PreviewPanel from './PreviewPanel';
import InspectorPanel from './InspectorPanel';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', component: ExplorerPanel },
  { id: 'viewport', title: '3D Viewport', component: ViewportPanel },
  { id: 'editor', title: 'App.tsx', component: EditorPanel },
  { id: 'preview', component: PreviewPanel },
  { id: 'inspector', component: InspectorPanel },
];

export function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia views={views} layout={layoutSchema} />
    </div>
  );
}
```

#### Vue 3 (`reddokia/vue`)

```vue
<script setup lang="ts">
import { RedDokia, type RedDokiaViewSchema } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import ExplorerPanel from './ExplorerPanel.vue';
import ViewportPanel from './ViewportPanel.vue';
import EditorPanel from './EditorPanel.vue';
import PreviewPanel from './PreviewPanel.vue';
import InspectorPanel from './InspectorPanel.vue';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', component: ExplorerPanel },
  { id: 'viewport', title: '3D Viewport', component: ViewportPanel },
  { id: 'editor', title: 'App.vue', component: EditorPanel },
  { id: 'preview', component: PreviewPanel },
  { id: 'inspector', component: InspectorPanel },
];
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia :views="views" :layout="layoutSchema" />
  </div>
</template>
```

#### Svelte 5 (`reddokia/svelte`)

```svelte
<script lang="ts">
  import { RedDokia, type RedDokiaViewSchema } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import ExplorerPanel from './ExplorerPanel.svelte';
  import ViewportPanel from './ViewportPanel.svelte';
  import EditorPanel from './EditorPanel.svelte';
  import PreviewPanel from './PreviewPanel.svelte';
  import InspectorPanel from './InspectorPanel.svelte';

  const views: RedDokiaViewSchema[] = [
    { id: 'explorer', component: ExplorerPanel },
    { id: 'viewport', title: '3D Viewport', component: ViewportPanel },
    { id: 'editor', title: 'App.svelte', component: EditorPanel },
    { id: 'preview', component: PreviewPanel },
    { id: 'inspector', component: InspectorPanel },
  ];
</script>

<div style="width: 100vw; height: 100vh">
  <RedDokia {views} layout={layoutSchema} />
</div>
```

#### Vanilla TS / JS (`reddokia`)

```ts
import { RedDokia, type RedDokiaViewSchema } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import ExplorerPanel from './ExplorerPanel';
import ViewportPanel from './ViewportPanel';
import EditorPanel from './EditorPanel';
import PreviewPanel from './PreviewPanel';
import InspectorPanel from './InspectorPanel';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', component: ExplorerPanel },
  { id: 'viewport', title: '3D Viewport', component: ViewportPanel },
  { id: 'editor', title: 'main.ts', component: EditorPanel },
  { id: 'preview', component: PreviewPanel },
  { id: 'inspector', component: InspectorPanel },
];

const dock = new RedDokia(document.getElementById('app')!, {
  views,
  layout: layoutSchema,
});
```

---

## Local Development

```bash
npm install
npm run dev            # Unified dev server (/: landing, /examples/: 24 live examples, /docs/: VitePress docs)
npm test               # Run Vitest unit test suite
npm run build:lib      # Build library bundles & type declarations (dist/)
npm run build:docs     # Generate EN/KO TypeDoc API & build VitePress site
npm run build          # Full production & GitHub Pages build (dist-pages/)
npm run preview:pages  # Preview GitHub Pages build locally under /RedDokia/
```

---

## License

[MIT](./LICENSE) © 2026-present [RedCamel](https://github.com/redcamel)
