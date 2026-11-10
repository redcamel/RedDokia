# 3. Getting Started & API Guide

## 3.1 Declarative 4-File Separation Pattern

`RedDokia` recommends a clean **4-File Declarative Architecture** so layout topology, view metadata, and React panel implementations never get tangled together:

1. **`layoutSchema.ts`**: Pure `RedDokiaLayoutSchema` tree topology (`0 JSX`)
2. **`viewsSchema.ts`**: Pure `RedDokiaViewSchema[]` metadata registry mapping view IDs to `component` references (`.ts` extension—no inline JSX)
3. **`panels.tsx`**: Concrete React panel UI components (`React.FC<RedDokiaViewRenderProps>`)
4. **`index.tsx`**: Top-level `<RedDokiaWorkbench />` or `<RedDokiaGrid />` assembly entry

> **Zero-Config Style Auto-Injection & Default Header Chrome**
> - Core `.rd-*` styles are automatically injected when you `import { RedDokiaWorkbench } from 'reddokia'`—you do **not** need `import 'reddokia/style.css'`.
> - `showGroupHeaderActions` defaults to `false`: split, float, and drawer actions live cleanly in tab drag gestures and the right-click tab context menu by default. Pass `showGroupHeaderActions={true}` if you want inline action buttons always visible in group headers.

```ts
// 1. layoutSchema.ts — Pure layout tree schema
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 240, views: ['scene-tree'] },
    {
      type: 'col',
      size: 1000,
      children: [
        {
          type: 'row',
          centerStage: true,
          size: 740,
          children: [
            { views: ['viewport-3d'], size: 620 },
            { views: ['shader-wgsl'], size: 380 }
          ]
        },
        { edgeSlot: 'bottom', size: 260, views: ['asset-drawer'] }
      ]
    }
  ]
};
```

```ts
// 2. viewsSchema.ts — Pure view metadata registry (.ts, zero JSX)
import type { RedDokiaViewSchema } from 'reddokia';
import {
  SceneTreePanel,
  Viewport3DPanel,
  ShaderWgslPanel,
  AssetDrawerPanel
} from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'scene-tree', title: 'Scene Hierarchy', icon: 'ListTree', component: SceneTreePanel },
  { id: 'viewport-3d', title: '3D Viewport', icon: 'Frame', component: Viewport3DPanel },
  { id: 'shader-wgsl', title: 'PBRSurface.wgsl', icon: 'Code2', component: ShaderWgslPanel },
  { id: 'asset-drawer', title: 'Asset Browser', icon: 'Terminal', component: AssetDrawerPanel }
];
```

```tsx
// 3. index.tsx — Workbench entry (core .rd-* styles auto-inject on import)
import React, { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function App() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={controllerRef}
      title="RedDokia Studio"
      logoText="RD"
      storageKey="my-studio-layout-v1"
      views={viewsSchema}
      defaultLayout={layoutSchema}
    />
  );
}
```

---

## 3.2 Imperative Controller API (`RedDokiaController`)

Control the workbench programmatically via `ref` or the `controller` prop passed to every rendered view component.

| Method | Description |
| :--- | :--- |
| `openView(viewId, targetGroupOrOptions?)` | Opens or focuses a view in a document group, supporting dynamic registration and preview tab options (`RedDokiaOpenViewOptions`). |
| `updateView(viewId, patch)` | Updates a view's `title`, `dirty`, `badge`, `pinned`, `preview`, or `closable` metadata at runtime. |
| `setGroupOptions(groupId, options)` | Toggles a group's tab header visibility (`showHeader: boolean`) or immutability lock (`locked: boolean`) at runtime. |
| `closeView(viewId)` | Closes a view tab and restores focus to the previous tab using the MRU (Most Recently Used) history stack. |
| `closeOtherViews(groupId, keepViewId)` | Closes all tabs in a group except `keepViewId` and protected (`pinned` / `closable: false`) tabs. |
| `closeViewsToRight(groupId, pivotViewId)` | Closes all tabs positioned to the right of `pivotViewId` within the group. |
| `closeSavedViews(groupId)` | Closes all saved tabs in the group while preserving unsaved (`dirty: true`) tabs. |
| `closeAllViews(groupId)` | Closes all closable, unpinned tabs in the group. |
| `splitGroup(groupId, direction)` | Splits a group `'horizontal'` (right) or `'vertical'` (bottom). |
| `dockViewToGroup(viewId, groupId, zone)` | Docks a view into `'center' \| 'left' \| 'right' \| 'top' \| 'bottom'` of a target group. |
| `dockViewToEdge(viewId, slot)` | Docks a view into `'left-top' \| 'left-bottom' \| 'right-top' \| 'right-bottom' \| 'bottom'`. |
| `toggleEdgeSlotDrawer(slot)` | Switches an Edge slot between pinned Grid Push docking and Slide-Over Drawer overlay mode. |
| `floatView(viewId, rect?)` / `floatGroup(groupId, rect?)` | Detaches a single view or an entire group into a Zero-Unmount floating window. |
| `redockFloatingGroup(floatingId, targetGroupId?)` | Redocks all tabs from a floating window back into the docking grid. |
| `popoutView(viewId, rect?)` / `popoutGroup(groupId, rect?)` | Detaches a view or group into a native OS browser pop-out window (`window.open` Portal). |
| `dockBackPopoutView(viewId, targetGroupId?, singleTabOnly?)` | Returns an entire pop-out window or a single tab back to the main workbench window. |
| `toggleMaximizeGroup(groupId?)` | Toggles full-workbench Zen Mode maximization for the active or specified group (`Shift+Esc`). |
| `equalizeSplit(splitId)` | Distributes child sizes evenly across a split container (same as double-clicking a Sash). |
| `undoLayout()` / `redoLayout()` | Steps backward or forward through up to 30 structural layout changes. |
| `setTheme(themeId)` / `setLocale(locale)` | Switches the built-in theme (`'dark'` \| `'light'`) or UI locale (`'en'` \| `'ko'`) at runtime. |
| `exportLayoutJson()` / `importLayoutJson(json)` | Serializes or restores a complete layout snapshot (grid, floating windows, pop-outs, and dynamic views). |

---

## 3.3 Built-in Keyboard Shortcuts & Drag Gestures

- **`Ctrl + K` (macOS: `Cmd + K`)**: Open the built-in Command Palette (search views, split actions, themes, and presets with `<ViewIcon />` rendering, quick clear button, shortcut footer, and auto-scrolling arrow-key navigation).
- **`Ctrl + B` (macOS: `Cmd + B`)**: Toggle the top-left sidebar (`left-top`).
- **`Ctrl + J` (macOS: `Cmd + J`)**: Toggle the bottom panel (`bottom`).
- **`Alt + ← / → / ↑ / ↓`**: Jump focus spatially to the nearest adjacent group in 2D (`focusAdjacentGroup`).
- **`Alt + Z` / `Alt + Shift + Z`**: Undo / Redo structural layout changes.
- **`Shift + Escape` (or double-click tab header / click header maximize)**: Toggle Zen Mode maximization for the active group.
- **`F2` (or double-click tab title)**: Inline rename a tab title.
- **`Delete` (when a tab is focused)**: Close the focused tab (protected inside locked groups; returns the tab to the main window when pressed in a multi-tab pop-out).
- **`← / → / Home / End` (when tab bar is focused)**: Navigate and activate tabs across grid groups, floating windows, and multi-tab pop-outs.
- **`↑ / ↓ / Home / End / Escape` (when menus or popovers are open)**: Keyboard navigation with `:focus-visible` highlighting across top-bar `View`/`Layout` dropdowns, `+N` tab overflow popovers, and right-click tab context menus (including `Lock/Unlock Group`).
- **Hold `Alt` while dragging a tab (or drop outside the stage)**: Bypass dock snapping and tear the tab off into a floating window at the pointer position.
- **Press `Escape` during a tab or group drag**: Cancel the active drag session and restore the original state.
- **Double-click a Sash or 2D corner intersection (or focus and press `Enter`)**: Equalize adjacent split panes (or both axes at a 2D corner intersection).
