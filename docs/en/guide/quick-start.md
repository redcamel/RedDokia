# Quick Start

Install `RedDokia`, render a minimal two-panel layout, and structure larger workspaces cleanly using declarative schemas.

---

## Requirements & Installation

`RedDokia` ships a **Zero-Dependency Vanilla DOM Engine (`reddokia`)** alongside official thin adapters for **React (`reddokia/react`)**, **Vue 3 (`reddokia/vue`)**, and **Svelte (`reddokia/svelte`)**, with built-in TypeScript declarations.

- **`reddokia`**: Zero-dependency Vanilla TypeScript/DOM engine (`createRedDokia`, `createRedDokiaGrid`) and all shared schema/controller types (`RedDokiaLayoutSchema`, `RedDokiaViewSchema`, `RedDokiaViewRenderProps`)
- **`reddokia/react`**: React 18+ / 19+ components (`<RedDokia />`, `<RedDokiaGrid />`, `<ViewIcon />`)
- **`reddokia/vue`**: Vue 3 components (`<RedDokia />`, `<RedDokiaGrid />`, `createRedDokiaVue`)
- **`reddokia/svelte`**: Svelte 4 / 5 components and actions (`<RedDokia />`, `<RedDokiaGrid />`, `use:redDokia`)

```bash
npm install reddokia
```

::: info Automatic Style Injection
Importing from `reddokia` automatically registers its scoped `.reddokia-root` stylesheet once in `document.head`. You do not need a separate `import 'reddokia/style.css'` statement.
:::

---

## Minimal Setup

`<RedDokia />` and `<RedDokiaGrid />` fill `100%` of their parent element's width and height. Make sure the wrapping container has a non-zero height.

::: warning Explicit Container Height Required
If the parent container has `height: 0`, the workspace will not be visible. Use `height: '100vh'` for full-screen apps, or `flex: 1` paired with `minHeight: 0` inside flex layouts.
:::

```tsx
import { RedDokia } from 'reddokia/react';
import type {
  RedDokiaLayoutSchema,
  RedDokiaViewSchema
} from 'reddokia';

const views: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: 'FolderTree',
    render: () => <div style={{ padding: 16 }}>File Tree</div>
  },
  {
    id: 'editor',
    title: 'main.ts',
    icon: 'FileCode',
    render: ({ width, height }) => (
      <div style={{ padding: 16 }}>
        Editor ({Math.round(width)} × {Math.round(height)} px)
      </div>
    )
  }
];

const defaultLayout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 240, views: ['explorer'] },
    { centerStage: true, size: 760, views: ['editor'] }
  ]
};

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia
        title="My Workspace"
        views={views}
        defaultLayout={defaultLayout}
      />
    </div>
  );
}
```

---

## Recommended 4-File Pattern

For production workspaces, separate **layout structure**, **view metadata**, **panel components**, and **workbench assembly** into four focused files so plain TypeScript schemas stay decoupled from JSX implementations.

::: code-group

```ts [layoutSchema.ts]
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      edgeSlot: 'left-top',
      size: 250,
      minWidth: 180,
      views: ['hierarchy']
    },
    {
      centerStage: true,
      size: 700,
      views: ['viewport', 'shader']
    },
    {
      edgeSlot: 'right-top',
      size: 280,
      minWidth: 200,
      views: ['inspector']
    }
  ]
};
```

```ts [viewsSchema.ts]
import type { RedDokiaViewSchema } from 'reddokia';
import {
  HierarchyPanel,
  ViewportPanel,
  ShaderPanel,
  InspectorPanel
} from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];
```

```tsx [panels.tsx]
import type React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={{ padding: 16 }}>
    <button onClick={() => controller.openView('shader')}>
      Focus Shader Tab
    </button>
  </div>
);

export const ViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={{ padding: 16 }}>
    Viewport: {Math.round(width)} × {Math.round(height)} px
  </div>
);

export const ShaderPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={{ padding: 16 }}>WGSL Shader Editor</div>
);

export const InspectorPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={{ padding: 16 }}>Selected Object Properties</div>
);
```

```tsx [index.tsx]
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function StudioWorkspace() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia
        title="Studio"
        storageKey="studio-layout-v1"
        views={viewsSchema}
        defaultLayout={layoutSchema}
      />
    </div>
  );
}
```

:::

---

## Vanilla JS / TS Usage (`reddokia`)

In Vanilla TypeScript/JavaScript or custom Web Components without a UI framework, import `createRedDokia(container, options)` directly from `reddokia`. Pass a `(hostEl, ctx) => ...` function to `component`—all workbench chrome, 120fps sash resizing, drag-and-drop docking, floating/pop-out windows, and keyboard shortcuts work 100% identically.

```ts
import { createRedDokia } from 'reddokia';

const container = document.getElementById('app')!;

const instance = createRedDokia(container, {
  title: 'Vanilla Studio',
  views: [
    {
      id: 'viewport',
      title: '3D Viewport',
      icon: 'Box',
      component: (hostEl, ctx) => {
        const label = document.createElement('div');
        label.style.padding = '16px';
        label.textContent = `Viewport: ${Math.round(ctx.width)} × ${Math.round(ctx.height)} px`;
        hostEl.appendChild(label);

        return {
          update: (nextCtx) => {
            label.textContent = `Viewport: ${Math.round(nextCtx.width)} × ${Math.round(nextCtx.height)} px`;
          },
          unmount: () => {
            hostEl.innerHTML = '';
          },
        };
      },
    },
    {
      id: 'inspector',
      title: 'Inspector',
      icon: 'Sliders',
      component: (hostEl) => {
        hostEl.innerHTML = '<div style="padding:16px">Property Inspector</div>';
      },
    },
  ],
  defaultLayout: {
    type: 'row',
    children: [
      { centerStage: true, size: 720, views: ['viewport'] },
      { edgeSlot: 'right-top', size: 280, views: ['inspector'] },
    ],
  },
});

// Imperative control: instance.controller.openView('inspector')
// Cleanup: instance.destroy()
```

---

## See Also

- **Live Example**: <a href="../../../examples/#step01-quickstart" target="_blank" rel="noopener">Step 01 · Minimal Quickstart ↗</a>
- **API Reference**: [`RedDokiaProps`](../api/interfaces/RedDokiaProps) · [`RedDokiaGridProps`](../api/type-aliases/RedDokiaGridProps) · [`createRedDokia`](../api/functions/createRedDokia)
