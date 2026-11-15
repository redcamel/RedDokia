# 3-Minute Quick Start

This guide shows how to install `reddokia` and spin up your first workspace in **React · Vue 3 · Svelte 5 · Vanilla TS** in under 3 minutes.

**Related Live Examples**
- <a href="../../../examples/#step01-quickstart" target="_blank" rel="noopener">Run Live Example (`#step01-quickstart`) ↗</a>
- <a href="../../../examples/#step02-grid-vs-workbench" target="_blank" rel="noopener">Compare `&lt;RedDokia /&gt;` vs `&lt;RedDokiaGrid /&gt;` (`#step02-grid-vs-workbench`) ↗</a>

---

## 1. Installation & Framework Entries

```bash
npm install reddokia
```

Import the subpath entry matching your UI framework. **No manual CSS file import is needed**—scoped `.reddokia-root` styles are injected automatically when the module loads.

| Environment | Import Path | Primary Exports |
| :--- | :--- | :--- |
| **React 18 / 19** | `import { RedDokia, RedDokiaGrid } from 'reddokia/react'` | `<RedDokia />`, `<RedDokiaGrid />`, `ViewIcon` |
| **Vue 3** | `import { RedDokia, RedDokiaGrid } from 'reddokia/vue'` | `<RedDokia />`, `<RedDokiaGrid />`, `createRedDokiaVue` |
| **Svelte 4 / 5** | `import { RedDokia, RedDokiaGrid, redDokia } from 'reddokia/svelte'` | `<RedDokia />`, `<RedDokiaGrid />`, `use:redDokia` |
| **Vanilla TS / JS** | `import { createRedDokia, createRedDokiaGrid } from 'reddokia'` | `createRedDokia()`, `createRedDokiaGrid()` |

---

## 2. Essential Checkpoint: Host Container Height

::: warning Why is my workspace blank? (0px Height Check)
RedDokia's root element (`.reddokia-root`) fills `width: 100%; height: 100%; flex: 1` of its parent container.
Make sure the parent element has an **explicit height** (`height: 100vh` or `flex: 1; min-height: 0`). If the parent container renders at `0px` height, RedDokia logs a helpful diagnostic warning in the console (`[RedDokia] Host container has 0px height...`).
:::

```css
/* Pattern A: Full-viewport workbench */
.workspace-host {
  width: 100vw;
  height: 100vh;
}

/* Pattern B: Inside an existing flex layout shell */
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.workspace-host {
  flex: 1;
  min-height: 0; /* Required so flex children do not overflow */
}
```

---

## 3. Fastest Start: Single-File Workspace

You don't need to write a nested layout tree to get started. Simply set `defaultSlot` (`'left' | 'center' | 'right' | 'bottom'`) on your views—or pass a flat `{ left, center, right, bottom }` object to `defaultLayout`—and RedDokia builds a multi-zone IDE layout automatically. (If `title` is omitted, it is humanized automatically from `id`, e.g. `'scene-explorer'` → `'Scene Explorer'`.)

::: code-group

```tsx [React (App.tsx)]
import React from 'react';
import { RedDokia, type RedDokiaViewSchema } from 'reddokia/react';

const VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-explorer',
    icon: 'FolderTree',
    defaultSlot: 'left',
    component: ({ width, height }) => (
      <div style={{ padding: 16 }}>Explorer ({width}×{height}px)</div>
    ),
  },
  {
    id: 'main-editor',
    icon: 'Code2',
    defaultSlot: 'center',
    component: ({ controller }) => (
      <div style={{ padding: 16 }}>
        <h3>Main Editor</h3>
        <button onClick={() => controller.openView('inspector')}>
          Focus Inspector
        </button>
      </div>
    ),
  },
  {
    id: 'inspector',
    icon: 'Sliders',
    defaultSlot: 'right',
    component: () => <div style={{ padding: 16 }}>Inspector Panel</div>,
  },
];

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia title="My Workspace" views={VIEWS} />
    </div>
  );
}
```

```vue [Vue 3 (App.vue)]
<script setup lang="ts">
import { defineComponent, h } from 'vue';
import {
  RedDokia,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema,
} from 'reddokia/vue';

const ExplorerPanel = defineComponent({
  setup(props: RedDokiaViewRenderProps) {
    return () =>
      h('div', { style: 'padding: 16px' }, `Explorer (${props.width}×${props.height}px)`);
  },
});

const EditorPanel = defineComponent({
  setup(props: RedDokiaViewRenderProps) {
    return () =>
      h('div', { style: 'padding: 16px' }, [
        h('h3', 'Main Editor'),
        h(
          'button',
          { onClick: () => props.controller.openView('inspector') },
          'Focus Inspector'
        ),
      ]);
  },
});

const InspectorPanel = defineComponent({
  setup() {
    return () => h('div', { style: 'padding: 16px' }, 'Inspector Panel');
  },
});

const VIEWS: RedDokiaViewSchema[] = [
  { id: 'scene-explorer', icon: 'FolderTree', defaultSlot: 'left', component: ExplorerPanel },
  { id: 'main-editor', icon: 'Code2', defaultSlot: 'center', component: EditorPanel },
  { id: 'inspector', icon: 'Sliders', defaultSlot: 'right', component: InspectorPanel },
];
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia title="My Workspace" :views="VIEWS" />
  </div>
</template>
```

```svelte [Svelte 5 (App.svelte)]
<script lang="ts">
  import { RedDokia, type RedDokiaViewSchema } from 'reddokia/svelte';
  import ExplorerPanel from './ExplorerPanel.svelte';
  import EditorPanel from './EditorPanel.svelte';
  import InspectorPanel from './InspectorPanel.svelte';

  const VIEWS: RedDokiaViewSchema[] = [
    { id: 'scene-explorer', icon: 'FolderTree', defaultSlot: 'left', component: ExplorerPanel },
    { id: 'main-editor', icon: 'Code2', defaultSlot: 'center', component: EditorPanel },
    { id: 'inspector', icon: 'Sliders', defaultSlot: 'right', component: InspectorPanel },
  ];
</script>

<div style="width: 100vw; height: 100vh;">
  <RedDokia title="My Workspace" views={VIEWS} />
</div>
```

```ts [Vanilla TS (index.ts)]
import { createRedDokia, type RedDokiaViewSchema } from 'reddokia';

const VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-explorer',
    icon: 'FolderTree',
    defaultSlot: 'left',
    component: (container, ctx) => {
      const render = (p = ctx) => {
        container.innerHTML = `<div style="padding:16px">Explorer (${p.width}×${p.height}px)</div>`;
      };
      render();
      return { update: render };
    },
  },
  {
    id: 'main-editor',
    icon: 'Code2',
    defaultSlot: 'center',
    component: (container, { controller }) => {
      container.innerHTML = `
        <div style="padding:16px">
          <h3>Main Editor</h3>
          <button id="focus-btn">Focus Inspector</button>
        </div>
      `;
      container
        .querySelector('#focus-btn')
        ?.addEventListener('click', () => controller.openView('inspector'));
    },
  },
  {
    id: 'inspector',
    icon: 'Sliders',
    defaultSlot: 'right',
    component: (container) => {
      container.innerHTML = `<div style="padding:16px">Inspector Panel</div>`;
    },
  },
];

const appEl = document.getElementById('app')!;
appEl.style.width = '100vw';
appEl.style.height = '100vh';

const dock = createRedDokia(appEl, {
  title: 'My Workspace',
  views: VIEWS,
});
```

:::

---

## 4. Production Pattern: 4-File Role Separation

For production applications, separating **Layout Data (`layoutSchema.ts`)**, **View Registry (`viewsSchema.ts`)**, **Panel UI Components (`panels`)**, and the **Mount Entry (`App`)** keeps your workspace modular and portable across frameworks:

```text
src/workspace/
├── layoutSchema.ts    # 1. Pure layout definition (Zone Map or Split Tree)
├── viewsSchema.ts     # 2. View metadata & component mapping (pure .ts)
├── WelcomePanel.*     # 3. Framework-native panel UI (.tsx / .vue / .svelte / .ts)
└── App.*              # 4. <RedDokia /> or createRedDokia() mount entry
```

### ① `layoutSchema.ts` (Shared 100% Across All Frameworks)

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],
  center: ['editor'],
  right: ['inspector'],
  bottom: ['terminal'],
};
```

### ② `viewsSchema.ts` (Identical Structure Across All Frameworks)

```ts
// viewsSchema.ts
import type { RedDokiaViewSchema } from 'reddokia';
import { ExplorerPanel, EditorPanel, InspectorPanel, TerminalPanel } from './panels';

export const VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Project Explorer',
    icon: 'FolderTree',
    defaultRole: 'tool',
    minWidth: 180,
    component: ExplorerPanel,
  },
  {
    id: 'editor',
    title: 'MainViewport.ts',
    icon: 'Code2',
    defaultRole: 'document',
    component: EditorPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: InspectorPanel,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: 'Terminal',
    defaultRole: 'tool',
    component: TerminalPanel,
  },
];
```

### ③ Panel Components & ④ Entry Assembly (Framework-Native)

::: code-group

```tsx [React (panels.tsx & App.tsx)]
// panels.tsx
import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';

export const EditorPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  width,
  height,
  controller,
}) => (
  <div style={{ padding: 16 }}>
    <h3>{viewId} ({width}×{height}px)</h3>
    <button onClick={() => controller.splitActiveGroup('horizontal')}>
      Split Right
    </button>
  </div>
);

// App.tsx
import { RedDokia } from 'reddokia/react';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia defaultLayout={LAYOUT} views={VIEWS} storageKey="my-ide-v1" />
    </div>
  );
}
```

```vue [Vue 3 (EditorPanel.vue & App.vue)]
<!-- EditorPanel.vue -->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 16px">
    <h3>{{ props.viewId }} ({{ props.width }}×{{ props.height }}px)</h3>
    <button @click="props.controller.splitActiveGroup('horizontal')">
      Split Right
    </button>
  </div>
</template>

<!-- App.vue -->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia :defaultLayout="LAYOUT" :views="VIEWS" storageKey="my-ide-v1" />
  </div>
</template>
```

```svelte [Svelte 5 (EditorPanel.svelte & App.svelte)]
<!-- EditorPanel.svelte -->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia/svelte';

  let { viewId, width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div style="padding: 16px;">
  <h3>{viewId} ({width}×{height}px)</h3>
  <button onclick={() => controller.splitActiveGroup('horizontal')}>
    Split Right
  </button>
</div>

<!-- App.svelte -->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { LAYOUT } from './layoutSchema';
  import { VIEWS } from './viewsSchema';
</script>

<div style="width: 100vw; height: 100vh;">
  <RedDokia defaultLayout={LAYOUT} views={VIEWS} storageKey="my-ide-v1" />
</div>
```

```ts [Vanilla TS (panels.ts & index.ts)]
// panels.ts
import type { RedDokiaViewMountHandler } from 'reddokia';

export const EditorPanel: RedDokiaViewMountHandler = (container, initialCtx) => {
  const titleEl = document.createElement('h3');
  const splitBtn = document.createElement('button');
  splitBtn.textContent = 'Split Right';
  splitBtn.addEventListener('click', () =>
    initialCtx.controller.splitActiveGroup('horizontal')
  );

  const wrapper = document.createElement('div');
  wrapper.style.padding = '16px';
  wrapper.append(titleEl, splitBtn);
  container.appendChild(wrapper);

  const sync = (ctx = initialCtx) => {
    titleEl.textContent = `${ctx.viewId} (${ctx.width}×${ctx.height}px)`;
  };
  sync();

  return {
    update: sync,
    unmount: () => {
      container.innerHTML = '';
    },
  };
};

// index.ts
import { createRedDokia } from 'reddokia';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

createRedDokia(document.getElementById('app')!, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  storageKey: 'my-ide-v1',
});
```

:::

---

## Next Steps

- Copy production-ready 2-Column, 3-Column Studio, 4-Zone IDE, and 2×2 Grid schemas in **[Layout Recipes](./layout-recipes.md)**.
- Learn how to share state across panels and guard unsaved tabs in **[Panels & State Sharing](./panels-and-state.md)**.
