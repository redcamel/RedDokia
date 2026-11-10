# 2. Core Engine Architecture

The `RedDokia` core engine (`src/core/`) is built around three foundational engineering principles: **eliminating React re-render bottlenecks**, **zero heap allocations in high-frequency frame loops**, and **an isolated, zero-dependency CSS token system**.

---

## 2.1 Zero-Unmount Flattened View Layer & Cross-Window Portals

In traditional recursive React split-tree renderers, splitting a group or moving a tab to a different branch changes its DOM nesting depth—causing **React to unmount and remount the view component**.
That destroys stateful workloads:
- **WebGPU / WebGL 3D canvas contexts are lost**
- **Embedded `<iframe>` documents reload and lose internal state**
- **Xterm.js terminal sessions, editor undo stacks, and scroll positions reset**

### Architecture Solution
1. `solveLayoutGeometry` traverses the layout tree and computes **workbench-relative pixel coordinates (`top`, `left`, `width`, `height`)** for every group (`groupRects`) and active view (`viewRects`).
2. `<RedDokiaWorkbench />` allocates a persistent DOM host element (`viewHostElementsRef`) per view and mounts all views inside a **single flattened overlay layer**, decoupled from layout tree depth.
3. Moving a tab across groups, splitting, floating, toggling Slide-Over drawers, or even **tearing a tab out into a multi-monitor OS browser window (`PopoutWindowPortal`) and docking it back** never unmounts the underlying React component—only CSS geometry and host DOM attachment update.

---

## 2.2 Virtual Geometry Pixel Solver & Zero-Allocation Buffers

Dragging a sash on a 120Hz display invokes the geometry solver and hit-tester every `8.33ms`. Allocating temporary arrays (`filter`, `map`, `slice`) or transient rect objects on each frame triggers garbage-collection (GC) pauses and dropped frames.

### Static `TypedArray` Scratch Buffers (`src/core/geometrySolver.ts`)
```ts
const MAX_TREE_DEPTH = 32;
const MAX_SPLIT_CHILDREN = 32;
const SCRATCH_STRIDE = MAX_SPLIT_CHILDREN;

const _scratchCollapsedFlags = new Uint8Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchFixedFlags = new Uint8Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchAllocatedSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchMinSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchMaxSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
```
- Each recursion `depth` indexes into an isolated slice (`depth * SCRATCH_STRIDE + i`), solving child collapse flags, `fixed` locks, and pixel allocations without allocating a single temporary array.

### In-Place Object Reuse (`createSolvedGeometryBuffer`, `createDockHitTargetBuffer`)
- During `requestAnimationFrame` sash drags, `fastGeometryBufferRef.current` is passed as `targetBuffer` into `solveLayoutGeometry`, mutating numeric fields on pre-allocated `Rect`, `GroupGeometry`, `ViewGeometry`, and `SashGeometry` instances in place.
- Computed coordinates write directly to `HTMLElement.style` via `groupDomRefs`, `viewDomRefs`, and `sashDomRefs` (Direct-DOM Fast-Path), committing React state once on `pointerup`.

---

## 2.3 Axis-Aware Min / Max / Fixed Pixel Constraint Solver

- Groups (`RedDokiaGroupSchema`), splits (`RedDokiaSplitSchema`), and individual views (`RedDokiaViewSpec`) can declare `minWidth`, `maxWidth`, `minHeight`, `maxHeight`, and `fixed: true`.
- `getEffectiveMinSize` and `getEffectiveMaxSize` combine the parent split axis (`horizontal` = width, `vertical` = height) with the active view (`activeViewId`) constraints, enforcing consistent pixel bounds across the 2-pass geometry solver, 1D/2D sash resizers, 8-way floating window handles, and Slide-Over drawer resizers.

---

## 2.4 Zero-Dependency Scoped `.rd-*` CSS & Theme Token Architecture

- `RedDokia` core components (`src/components/`) have zero external CSS framework dependencies and rely exclusively on scoped `.rd-*` / `.reddokia-*` classes and `--rd-*` custom properties. Core `.rd-*` styles auto-inject when importing from `'reddokia'`, requiring no manual `import 'reddokia/style.css'`.
- A scoped `.reddokia-root` reset shields the workbench from host-application CSS bleed. Built-in `dark` and `light` themes provide layered elevation shadows (`--rd-shadow-*`), semantic status colors (`--rd-color-warning`, `--rd-color-success`, `--rd-color-danger`), unified Teal accents across floating/drawer/pop-out surfaces, runtime `customTheme` variable mapping, non-clipped focus rings (`z-index: 15`) even when `islandGap = 0`, and full `@media (prefers-reduced-motion: reduce)` support.
- **Layout Edge Cases, Stacking Contexts & Micro-UX Polish**:
  - **Minimal Default Group Header Chrome**: `showGroupHeaderActions` defaults to `false` to keep tab bars clean; split, float, and drawer actions remain effortlessly accessible via tab drag and the right-click tab context menu (set `showGroupHeaderActions={true}` to show inline action buttons).
  - **Headerless 4-Corner Clipping & Flush Maximized Frames**: Groups with `showHeader: false` (`data-reddokia-headerless="true"`) clip all four corners cleanly to `--rd-island-radius`, while maximized floating windows (`data-reddokia-maximized="true"`) use `border-radius: 0` to sit flush with the stage.
  - **Pinned Floating Badge Slot, 8-Way Hover Guides & SE Grip Hierarchy**: Floating windows pin their `FLOAT` badge inside `.rd-tabbar__left` so horizontal tab scrolling never clips it, dim inactive `se` corner grips (`opacity: 0.42`) until focused or hovered (`--rd-accent-teal`), and highlight 8-way resize edges on hover.
  - **Slide-Over Drawer Z-Layer Isolation & Overflow Popover Flip-Up**: Drawer groups (`.rd-group--drawer`) separate background chrome (`.rd-drawer__chrome`, `z-28`) and headers/resize handles (`z-30`, raised to `z-310` when overflow is open) from view portals (`z-29`). Opening `.rd-tabbar__overflow-menu` scrolls the active tab into view and flips upward (`--up`) near the bottom viewport edge.
  - **Centered Root-Edge Drop Pills & Pop-Out Metadata Sync**: Outer root-edge dock pills (`.rd-root-pill`) preserve `translateX/Y(-50%) scale(1.12)` centering when active, while single- and multi-tab pop-out headers synchronize horizontal wheel scrolling and `dirty`, `badge`, `pinned` (`.rd-popout__pin-badge`), and `preview` indicators with the main window.
  - **Immutable Locked Groups (`locked: true`) & Full `i18n` Coverage**: Locked groups display a `<Lock /> LOCKED` badge, block tab closing/splitting/detaching/drag-out and top-bar `Layout` splits, allow instant Lock/Unlock toggling from the tab context menu, and localize drag HUDs, docking/floating/pop-out toasts, and the command palette across `en` and `ko`.
  - **Keyboard Accessibility & Workbench-Scoped Toasts**: Top-bar menus (`role="menuitem"`, live open-view checkmarks across grid/floating/pop-out, responsive `< 640px` layout), overflow popovers, multi-tab `PopoutWindowPortal`, `TabContextMenu`, `CommandPaletteModal` (with `<ViewIcon />`, clear button, and shortcut footer), and 1D/2D corner sashes (`Enter` to equalize) all support keyboard navigation and `:focus-visible` states, while `.rd-toast` notifications stay scoped inside the workbench (`position: absolute`).
  - **120fps Sash Drag Highlighting & Theme Elevation Tokens**: 1D/2D and drawer sashes maintain `data-dragging="true"` throughout active drags to eliminate highlight flicker at high pointer velocities, paired with calibrated `--rd-shadow-*` depth tokens across `dark` and `light` themes.
