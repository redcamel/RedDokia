# Architecture

How `RedDokia` keeps mounted view instances alive across structural tree changes and sustains low-latency resizing on high-refresh-rate displays.

---

## 1. Flattened Portal View Layer (Zero-Unmount)

Conventional recursive split-grid components render panel children directly inside nested DOM branches. Whenever a user splits a pane or moves a tab to another branch, the DOM hierarchy depth changes—causing React to **unmount and remount** the component and lose WebGPU/WebGL contexts, terminal sessions, and iframe state.

`RedDokia` decouples the **logical layout tree** from **physical view host DOM nodes**:

```text
Logical Layout Tree (SplitNode / GroupNode)
                   │
                   ▼
      solveLayoutGeometry(tree, viewport)
        ├──► Grid Chrome Layer (tab headers, sashes, drawer frames)
        └──► Persistent View Host Map (one DOM element per view)
               ├── React createPortal (mounted once per view)
               └── Reparented across:
                     • Main Grid / Slide-Over Drawer Layer
                     • Floating Window Container
                     • Native Popout Window (window.open)
```

1. `solveLayoutGeometry` computes pixel-aligned bounding boxes (`top`, `left`, `width`, `height`) for every group and visible view relative to the container.
2. Each view receives a persistent host DOM element, and its React subtree renders inside that host via `createPortal`.
3. Moving a tab across splits, drawers, floating windows, or popout windows only updates CSS coordinates and DOM attachment—preserving the mounted React instance.

---

## 2. Static Scratch Buffers & Direct-DOM Resizing

On a 120Hz display, dragging a sash triggers layout solving and hit-testing roughly every `8.3ms`. Allocating temporary arrays or triggering full React state updates on every frame introduces garbage-collection pauses and component re-render overhead.

- **Pre-Allocated Scratch Buffers**: `geometrySolver` evaluates split trees using module-level `Float64Array` / `Uint8Array` buffers indexed by tree depth alongside reusable output buffers (`createSolvedGeometryBuffer`), avoiding per-frame heap allocations.
- **Direct-DOM Fast-Path**: During an active sash drag (`pointermove` / `requestAnimationFrame`), `RedDokia` writes solved pixel coordinates directly to group, view, and sash `HTMLElement.style` properties and emits `onViewResize` without re-rendering React state. React state and undo history synchronize once on `pointerup`.

---

## 3. Two-Pass Constraint Solving & Tree Normalization

- **Axis-Aware Two-Pass Clamping**: The solver combines parent split orientation (`horizontal` / `vertical`) with group and active-view `fixed`, `minWidth`/`maxWidth`, and `minHeight`/`maxHeight` bounds, redistributing surplus or deficit pixels across flexible siblings in a second pass.
- **Tree Normalization (`normalizeTree`)**: Closing or moving tabs automatically prunes empty standard groups and redundant single-child `SplitNode` wrappers while preserving `isCenterStage` and `edgeSlot` anchors.

---

## See Also

- **Core Engine API**: [`solveLayoutGeometry`](../api/functions/solveLayoutGeometry) · [`createSolvedGeometryBuffer`](../api/functions/createSolvedGeometryBuffer) · [`hitTestDockTarget`](../api/functions/hitTestDockTarget) · [`normalizeTree`](../api/functions/normalizeTree)
