# <picture><source media="(prefers-color-scheme: dark)" srcset="./public/logo-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./public/logo-light.svg"><img alt="RedDokia" src="./public/logo-dark.svg" height="36"></picture>

**The Docking Engine for Modern Web Apps.**

Zero-dependency, state-preserving docking workbench engine for **Vanilla TS/JS**, **React 18/19**, **Vue 3**, and **Svelte 5**.  
Build nested split grids, JetBrains-style 6-slot EdgeBars, floating windows, multi-monitor OS pop-outs, TopBar menus, and StatusBars from a single declarative schema—without ever unmounting your panels.

- **Official Home & Live Studio**: https://redcamel.github.io/RedDokia/
- **Interactive Tutorials (20 Steps + 2 Showcases)**: https://redcamel.github.io/RedDokia/examples/
- **Documentation & API (EN)**: https://redcamel.github.io/RedDokia/docs/en/
- **Documentation & API (KO)**: https://redcamel.github.io/RedDokia/docs/ko/

---

## Why RedDokia?

- **Zero-Unmount State Preservation**: Persistent host DOM nodes are reparented (`Element.moveBefore` when available) across splits, drags, floating windows, and OS pop-outs—keeping WebGPU/Three.js canvases, scroll positions, and editor state intact.
- **All-in-One IDE Workbench Shell**: Declarative **6-slot EdgeBars** (`leftTop`, `leftBottom`, `rightTop`, `rightBottom`, `bottomLeft`, `bottomRight`) around a protected center `contents` stage, plus built-in **TopBar** multi-level menus, **StatusBar**, and **tab context menus**.
- **Zero-Config OS Pop-Outs**: Detach any view into a native OS browser window with zero `/popout.html` template required—styles, themes, and favicons mirror automatically, and closing the window safely redocks the panel.
- **One Schema, Four Frameworks**: Share the exact same `layoutSchema.ts` across **React 18/19**, **Vue 3** (Volar-typed), **Svelte 5** (Runes native), and **Vanilla TS/JS**.
- **Zero Runtime Dependencies**: Scoped `.rd-*` styles auto-inject on import (with Strict CSP `nonce` support), plus built-in `storageKey` persistence, JSON snapshots, 1-frame batched `onViewResize`, CSS token themes, and open i18n (`en` / `ko` / `ja` + custom locales).

---

## Installation

```bash
npm install reddokia
```

### Package Exports

| Entry Point | Target | Notes |
| :--- | :--- | :--- |
| `reddokia` | Vanilla TS / JS | Zero-dependency core engine (`~50 kB` gzip) |
| `reddokia/react` | React 18 / 19 | Zero-Unmount `createPortal` adapter |
| `reddokia/vue` | Vue 3 | Full `DefineComponent` Volar IDE types + `<Teleport>` |
| `reddokia/svelte` | Svelte 5 | Native `mount` / `unmount` + `SvelteMap` Runes reactivity |
| `reddokia/style.css` | Stylesheet | Optional manual import (auto-injected by default) |

---

## Quick Start

### 1. Define a Shared Layout Schema (`layoutSchema.ts`)

The layout schema is 100% identical across React, Vue, Svelte, and Vanilla.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: {
    logoText: 'RD',
    title: 'RedDokia Studio',
  },
  leftTopEdgeBar: { size: 240, children: ['hierarchy'] },
  contents: ['viewport', 'shader'],
  rightTopEdgeBar: { size: 280, children: ['inspector'] },
  statusBar: true,
};
```

### 2. Mount in Your Framework

#### React 18 / 19 (`reddokia/react`)

```tsx
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function App() {
  return (
    <RedDokia
      storageKey="studio-layout-v1"
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}
```

#### Vue 3 (`reddokia/vue`)

```vue
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    storageKey="studio-layout-v1"
    :views="viewsSchema"
    :layout="layoutSchema"
  />
</template>
```

#### Svelte 5 (`reddokia/svelte`)

```svelte
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  storageKey="studio-layout-v1"
  views={viewsSchema}
  layout={layoutSchema}
/>
```

#### Vanilla TS / JS (`reddokia`)

```ts
import { RedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const dock = new RedDokia(document.getElementById('app')!, {
  storageKey: 'studio-layout-v1',
  views: viewsSchema,
  layout: layoutSchema,
});
```

---

## Local Development

```bash
npm install
npm run dev            # Unified dev server (/: landing, /examples/: 20-step tutorials, /docs/: VitePress docs)
npm test               # Run Vitest unit test suite
npm run build:lib      # Build library bundles & type declarations (dist/)
npm run build:docs     # Generate EN/KO TypeDoc API & build VitePress site
npm run build          # Full 4-stage production & GitHub Pages build (dist-pages/)
npm run preview:pages  # Preview GitHub Pages build locally under /RedDokia/
```

---

## License

[MIT](./LICENSE) © 2026-present [RedCamel](https://github.com/redcamel)
