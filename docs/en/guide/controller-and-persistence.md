# Controller & Persistence

Control the workspace imperatively with `RedDokiaController`, persist layouts to `localStorage` or a backend database, and synchronize 3D canvas resolutions during sash drags.

---

## Imperative Controller (`RedDokiaController`)

Access the controller via a component `ref`, the `onReady` callback, or the `controller` prop passed to every rendered view.

```tsx
import { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';

export function App() {
  const ctrlRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={ctrlRef}
      onReady={ctrl => console.log('Active theme:', ctrl.getLayoutState().themeId)}
      views={views}
      defaultLayout={defaultLayout}
    />
  );
}
```

### Controller Methods by Category

| Category | Methods |
| :--- | :--- |
| **Views & Tabs** | `openView`, `registerView`, `activateView`, `updateView`, `setViewDirty`, `togglePinView`, `renameView`, `promotePreviewView`, `closeView`, `closeSavedViews`, `closeOtherViews`, `closeViewsToRight`, `closeAllViews` |
| **Splits, Docking & Focus** | `splitGroup`, `dockViewToGroup`, `dockViewToRootEdge`, `dockViewToEdge`, `swapGroups`, `equalizeSplit`, `focusAdjacentGroup`, `moveActiveViewToAdjacentGroup`, `toggleMaximizeGroup`, `setGroupOptions` |
| **Edge Slots & Drawers** | `toggleEdgeSlot`, `toggleEdgeSlotDrawer`, `isEdgeSlotDrawer`, `toggleLeftColumn`, `toggleRightColumn`, `toggleGroupCollapse` |
| **Floating & Popouts** | `floatView`, `floatGroup`, `redockFloatingGroup`, `toggleFloatingCollapse`, `toggleFloatingMaximize`, `popoutView`, `popoutGroup`, `dockBackPopoutView`, `getPopoutViewIds` |
| **State, History & Settings** | `getLayoutState`, `exportLayoutJson`, `importLayoutJson`, `resetLayout`, `undoLayout`, `redoLayout`, `canUndoLayout`, `canRedoLayout`, `setTheme`, `setLocale`, `openCommandPalette` |

See [`RedDokiaController`](../api/interfaces/RedDokiaController) for full method signatures and return types.

---

## Persisting Layouts (`storageKey` & JSON Snapshots)

### 1) Automatic `localStorage` Persistence
Set `storageKey` to automatically save and restore split ratios, open tabs, drawer modes, and floating window positions across reloads. When an application update changes your base layout structure, increment `storageVersion` to discard outdated cached snapshots cleanly.

```tsx
<RedDokiaWorkbench
  storageKey="my-ide-layout"
  storageVersion="2026-v2" // Mismatched stored versions fall back to defaultLayout
  views={views}
  defaultLayout={defaultLayout}
/>
```

### 2) Server / Cloud Profile Serialization (`exportLayoutJson`)
To store user workspace profiles in a database, serialize and restore the full state as JSON. `importLayoutJson` returns `true` when a valid snapshot is applied.

```ts
const json = controller.exportLayoutJson();
await saveUserWorkspaceProfile(json);

const applied = controller.importLayoutJson(savedJson);
```

---

## Layout History (`Undo / Redo`)

Structural layout mutations—splits, docking, panel collapse, and floating changes—are recorded in a 30-step ring buffer. Users can step backward or forward with `Alt + Z` / `Alt + Shift + Z`, or via `controller.undoLayout()` and `controller.redoLayout()`.

---

## High-Frequency Canvas Resize Sync (`onViewResize`)

While dragging a sash, `RedDokia` updates DOM coordinates directly without re-rendering React components and emits `onViewResize` on each frame. Subscribe to `onViewResize` to resize WebGPU, WebGL, Three.js, or Monaco viewports without render overhead:

```tsx
const canvasMap = new Map<string, HTMLCanvasElement>();

<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  onViewResize={({ viewId, width, height }) => {
    const canvas = canvasMap.get(viewId);
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    // Update renderer viewport and camera aspect ratio here
  }}
/>
```

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step20-external-controller" target="_blank" rel="noopener">Step 20 · External Toolbar Control & Zen Mode ↗</a>
  - <a href="../../../examples/#step25-auto-persistence" target="_blank" rel="noopener">Step 25 · Auto `storageKey` Persistence & Versioning ↗</a>
  - <a href="../../../examples/#step26-json-snapshot" target="_blank" rel="noopener">Step 26 · JSON Snapshot Export & Restore ↗</a>
  - <a href="../../../examples/#step27-time-machine" target="_blank" rel="noopener">Step 27 · Layout History (Undo / Redo) ↗</a>
  - <a href="../../../examples/#step30-resize-a11y" target="_blank" rel="noopener">Step 30 · 120fps `onViewResize` Stream ↗</a>
- **API Reference**: [`RedDokiaController`](../api/interfaces/RedDokiaController) · [`RedDokiaResizeEvent`](../api/interfaces/RedDokiaResizeEvent) · [`RedDokiaSerializedSnapshot`](../api/interfaces/RedDokiaSerializedSnapshot)
