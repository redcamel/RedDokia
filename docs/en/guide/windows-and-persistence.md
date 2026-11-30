# Floating Windows, OS Pop-out & Persistence

::: tip Live Examples
- <a href="../../../examples/?step=floating-and-state-keepalive" target="_self">STEP 09 · Floating, OS Pop-out &amp; Keep-Alive</a>
- <a href="../../../examples/?step=persistence" target="_self">STEP 16 · Persistence &amp; JSON Snapshots</a>
- <a href="../../../examples/?step=redgpu-webgpu-studio" target="_self">SHOWCASE 03 · Simple 3D Studio - RedGPU</a>
- <a href="../../../examples/?step=threejs-3d-studio" target="_self">SHOWCASE 04 · Simple 3D Studio - Three.js</a>
:::

## 1. Floating Tear-Off Windows

- Drag a tab outside the container (or `Alt`+drag) to detach it into a floating window (`controller.floatView()` / `controller.floatGroup()`).
- Supports 8-way resizing, focus z-order stacking, viewport clamping, and one-click re-docking (`controller.redockFloatingGroup(floatingId)`).
- Detached views receive `isFloating: true` in `RedDokiaViewRenderProps`.

### Close (`×`) & Auto-Return Policy Across Floating / Pop-out Windows

| View Category | Behavior on Floating Window Close (`×`) or OS Pop-out Close |
| :--- | :--- |
| **Closable Tab (`closable !== false`)** | Clicking `×` on a floating window closes the tab (respecting `onBeforeCloseView`). Closing an OS pop-out window automatically re-docks the tab into the main grid to prevent accidental data loss. |
| **Non-Closable Tab (`closable: false`)** | Never destroyed; safely re-docks back into the main grid. |
| **`EdgeBar` Tool Panel** | Remembers its `originEdgeSlot` and automatically docks back into its originating `EdgeBar` rail slot. |

## 2. Multi-Monitor OS Browser Pop-out (`popoutView` · `popoutFavicon`)

Detach a view (`controller.popoutView(viewId)`) or group (`controller.popoutGroup(groupId)`) into an OS browser window (`window.open`) while keeping state alive (`isPopout: true`). Call `controller.recallPopoutView(viewId)` to dock it back programmatically at any time.

```text
[Main Window] ── popoutView() ──▶ [about:blank OS Window] (CSS · Theme · Favicon auto-synced)
      ▲                                     │
      └──── window close / recall ──────────┘ (auto re-docks to original group or originEdgeSlot)
```

### Custom Pop-out Favicon (`popoutFavicon`)

Favicon resolution order:

1. Explicit `popoutFavicon` prop (URL or `data:image/svg+xml` URI)
2. Host document `<link rel*="icon">` (live-synced via `MutationObserver`)
3. Built-in RedDokia SVG favicon fallback

```tsx
<RedDokia
  views={views}
  layout={layout}
  popoutFavicon="/brand-popout-icon.svg"
/>
```

::: info Popup Blocker, Auto-Recovery & 3D Camera Input Bridge
If `window.open` is blocked by the browser, RedDokia safely rolls back and keeps the view in the main window. Closing the OS pop-out window automatically re-docks the view without unmounting it. RedDokia also forwards pointer release (`mouseup`, `pointerup`, `touchend`) and keyboard events from the pop-out window back to the host `window`, so 3D camera controllers (such as RedGPU `OrbitController` and Three.js `OrbitControls`) continue working seamlessly without extra code.
:::

## 3. Persistence (`storageKey` · JSON Snapshots)

| Mechanism | When to Use | API |
| :--- | :--- | :--- |
| **Auto-Save (`storageKey`)** | Remember user workspace layout across page reloads in `localStorage` (opt-in; omit for memory-only) | `<RedDokia storageKey="my-ide-v1" />` |
| **Manual Snapshots (JSON)** | Save/load layouts to a backend DB or `.json` project files (works with or without `storageKey`) | `controller.exportLayoutJson()` / `controller.importLayoutJson(json)` |

```ts
// Capture a versioned JSON snapshot (splits, tabs, theme, EdgeBar labels, floating windows)
const snapshotJson = controller.exportLayoutJson();

// Restore the exact captured layout later
controller.importLayoutJson(snapshotJson);

// Reset back to the initial layoutSchema
controller.resetLayout();
```
