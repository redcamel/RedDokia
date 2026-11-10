# Quick Start

Install `RedDokia`, render a minimal two-panel layout, and structure larger workspaces cleanly using declarative schemas.

---

## Requirements & Installation

`RedDokia` requires **React `18.0+` or `19.0+`** and ships with built-in TypeScript declarations.

```bash
npm install reddokia
```

::: info Automatic Style Injection
Importing from `reddokia` automatically registers its scoped `.reddokia-root` stylesheet once in `document.head`. You do not need a separate `import 'reddokia/style.css'` statement.
:::

---

## Minimal Setup

`<RedDokiaWorkbench />` and `<RedDokiaGrid />` fill `100%` of their parent element's width and height. Make sure the wrapping container has a non-zero height.

::: warning Explicit Container Height Required
If the parent container has `height: 0`, the workspace will not be visible. Use `height: '100vh'` for full-screen apps, or `flex: 1` paired with `minHeight: 0` inside flex layouts.
:::

```tsx
import {
  RedDokiaWorkbench,
  type RedDokiaLayoutSchema,
  type RedDokiaViewSchema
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
      <RedDokiaWorkbench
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
import { RedDokiaWorkbench } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function StudioWorkspace() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokiaWorkbench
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

## See Also

- **Live Example**: <a href="../../../examples/#step01-quickstart" target="_blank" rel="noopener">Step 01 · Minimal Quickstart ↗</a>
- **API Reference**: [`RedDokiaWorkbenchProps`](../api/interfaces/RedDokiaWorkbenchProps) · [`RedDokiaGridProps`](../api/type-aliases/RedDokiaGridProps)
