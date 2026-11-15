# Panels & State Sharing

Learn how to write individual panel components and **share real-time state across your left explorer tree, central viewport, and right inspector panels**.

**Related Live Examples**
- <a href="../../../examples/#step12-preview-tabs" target="_blank" rel="noopener">Preview Tabs (`#step12-preview-tabs`) ↗</a>
- <a href="../../../examples/#step15-dirty-and-badges" target="_blank" rel="noopener">Dirty State & Badges (`#step15-dirty-and-badges`) ↗</a>
- <a href="../../../examples/#step16-close-guard" target="_blank" rel="noopener">Async Close Guard (`#step16-close-guard`) ↗</a>
- <a href="../../../examples/#step21-dynamic-views" target="_blank" rel="noopener">Dynamic Views (`#step21-dynamic-views`) ↗</a>
- <a href="../../../examples/#step22-zero-unmount" target="_blank" rel="noopener">Zero-Unmount State Preservation (`#step22-zero-unmount`) ↗</a>

---

## 1. Props Passed to Every Panel (`RedDokiaViewRenderProps`)

Every panel component receives the same `RedDokiaViewRenderProps<TParams>` context across all frameworks:

| Property | Type | Description |
| :--- | :--- | :--- |
| `viewId` | `string` | Unique ID of the rendered view instance |
| `groupId` | `string \| null` | ID of the group currently hosting this view (`'popout'` when popped out) |
| `width` / `height` | `number` | Live pixel dimensions (`px`) of the panel body computed by the layout solver |
| `isActive` / `visible` | `boolean` | Whether this tab is currently the active front tab in its group |
| `params` | `TParams` | Custom parameter payload passed at registration or via `openView` / `updateView` |
| `controller` | `RedDokiaController` | Imperative controller to open other views, update tab metadata, or mutate layout |

---

## 2. Two Standard Patterns for Cross-Panel State Sharing

A common question when building an IDE or 3D studio is: **"When a user clicks an item in the left explorer panel, how do the center viewport and right inspector panel react immediately?"**

### Pattern A: Share Your Framework's Native Reactive Store (Recommended)

Because RedDokia mounts every panel inside your framework's native component tree and never unmounts panels when splitting or moving tabs (`Zero-Unmount`), your standard **React Context / Zustand**, **Vue `reactive()` / Pinia**, **Svelte 5 `$state` module**, or **Vanilla EventTarget** works seamlessly across all panels.

::: code-group

```tsx [React (Context / Store)]
// workspaceStore.tsx
import React, { createContext, useContext, useState } from 'react';

const SelectionContext = createContext<{
  selectedNode: string;
  setSelectedNode: (id: string) => void;
}>({ selectedNode: 'Camera_01', setSelectedNode: () => {} });

export const useSelection = () => useContext(SelectionContext);

// TreePanel.tsx (Left Panel)
export const TreePanel = () => {
  const { selectedNode, setSelectedNode } = useSelection();
  return (
    <div style={{ padding: 12 }}>
      {['Camera_01', 'DirectionalLight', 'HeroMesh'].map((node) => (
        <button
          key={node}
          onClick={() => setSelectedNode(node)}
          style={{ fontWeight: selectedNode === node ? 700 : 400 }}
        >
          {node}
        </button>
      ))}
    </div>
  );
};

// InspectorPanel.tsx (Right Panel)
export const InspectorPanel = () => {
  const { selectedNode } = useSelection();
  return <div style={{ padding: 12 }}>Inspecting: <strong>{selectedNode}</strong></div>;
};
```

```vue [Vue 3 (reactive Store)]
<!-- workspaceStore.ts -->
<script lang="ts">
import { reactive } from 'vue';

export const workspaceStore = reactive({
  selectedNode: 'Camera_01',
});
</script>

<!-- TreePanel.vue (Left Panel) -->
<script setup lang="ts">
import { workspaceStore } from './workspaceStore';
const nodes = ['Camera_01', 'DirectionalLight', 'HeroMesh'];
</script>
<template>
  <div style="padding: 12px">
    <button
      v-for="node in nodes"
      :key="node"
      @click="workspaceStore.selectedNode = node"
    >
      {{ node }}
    </button>
  </div>
</template>

<!-- InspectorPanel.vue (Right Panel) -->
<script setup lang="ts">
import { workspaceStore } from './workspaceStore';
</script>
<template>
  <div style="padding: 12px">
    Inspecting: <strong>{{ workspaceStore.selectedNode }}</strong>
  </div>
</template>
```

```svelte [Svelte 5 ($state Runes)]
<!-- workspaceStore.svelte.ts -->
export const workspaceStore = $state({
  selectedNode: 'Camera_01',
});

<!-- TreePanel.svelte (Left Panel) -->
<script lang="ts">
  import { workspaceStore } from './workspaceStore.svelte';
  const nodes = ['Camera_01', 'DirectionalLight', 'HeroMesh'];
</script>
<div style="padding: 12px;">
  {#each nodes as node}
    <button onclick={() => (workspaceStore.selectedNode = node)}>
      {node}
    </button>
  {/each}
</div>

<!-- InspectorPanel.svelte (Right Panel) -->
<script lang="ts">
  import { workspaceStore } from './workspaceStore.svelte';
</script>
<div style="padding: 12px;">
  Inspecting: <strong>{workspaceStore.selectedNode}</strong>
</div>
```

```ts [Vanilla TS (Pub/Sub Store)]
// workspaceStore.ts
type Listener = (selectedNode: string) => void;
const listeners = new Set<Listener>();
let currentSelected = 'Camera_01';

export const workspaceStore = {
  get selectedNode() {
    return currentSelected;
  },
  setSelectedNode(next: string) {
    currentSelected = next;
    listeners.forEach((fn) => fn(currentSelected));
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    fn(currentSelected);
    return () => listeners.delete(fn);
  },
};
```

:::

### Pattern B: Per-View `params` & Tab Metadata Patching (`controller.updateView`)

To update data attached to a specific tab instance (such as file path, line number, unsaved `dirty` dot, or notification `badge`) and serialize it into `localStorage` snapshots automatically, call `controller.updateView(viewId, patch)`:

```ts
// Update a specific view's params, badge, or dirty indicator from anywhere
controller.updateView('editor-main', {
  title: 'shader.wgsl *',
  dirty: true,
  badge: 3,
  params: { filePath: '/shaders/pbr.wgsl', line: 42 },
});
```

---

## 3. Spawning Dynamic Tabs (`openView` + `templateId`)

When opening multiple files in a code editor or spawning new terminal instances via a `+ New Terminal` button, reference an existing registered view's `id` as `templateId` in `controller.openView()`:

```ts
// Inherit the component and icon from 'code-template' to spawn a new file tab dynamically
controller.openView(`file-${Date.now()}`, {
  templateId: 'code-template',
  title: 'NewComponent.tsx',
  icon: 'FileCode',
  preview: true, // Opens as an italic preview tab (promotes to permanent tab on double-click or edit)
  params: { path: '/src/NewComponent.tsx' },
});
```

---

## 4. Unsaved Changes Close Guard (`onBeforeCloseView`)

When a user clicks a tab's `×` button or presses the close shortcut, `onBeforeCloseView` is invoked:
- Returning `false` (or `Promise<false>`) cancels the close action.
- Because it supports async `Promise<boolean>`, you can open a **custom framework modal** instead of blocking with `window.confirm`.

::: code-group

```tsx [React]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  onBeforeCloseView={async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(
      `'${viewSpec.title}' has unsaved changes. Close anyway?`
    );
  }}
/>
```

```vue [Vue 3]
<RedDokia
  :defaultLayout="LAYOUT"
  :views="VIEWS"
  :onBeforeCloseView="async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(viewSpec.title);
  }"
/>
```

```svelte [Svelte 5]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  onBeforeCloseView={async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(viewSpec.title);
  }}
/>
```

```ts [Vanilla TS]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  onBeforeCloseView: async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(viewSpec.title);
  },
});
```

:::

---

## 5. 120fps High-Frequency Resize Stream (`onViewResize`)

While dragging a sash (splitter), `onViewResize` fires on every frame for visible views whose pixel dimensions changed. Use it to resize WebGPU/WebGL canvases, 3D viewports, or charts with zero lag:

- <a href="../../../examples/#step27-layout-history" target="_blank" rel="noopener">Run Live Example (`#step27-layout-history` — Undo/Redo & Resize) ↗</a>

```ts
onViewResize: ({ viewId, groupId, width, height, top, left }) => {
  if (viewId === 'webgpu-viewport') {
    renderer.setSize(width, height);
  }
}
```
