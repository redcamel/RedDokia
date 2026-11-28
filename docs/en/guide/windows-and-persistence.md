# Floating Windows, OS Pop-out & Persistence

::: tip Live Examples
- <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · Floating, OS Pop-out &amp; Keep-Alive</a>
- <a href="../../../examples/#persistence" target="_self">STEP 16 · Persistence &amp; JSON Snapshots</a>
:::

## 1. Floating Tear-Off Windows

- Drag a tab outside the container (or `Alt`+drag) to detach it into a floating window (`controller.floatView()` / `controller.floatGroup()`).
- Supports 8-way resizing, focus z-order stacking, viewport clamping, and one-click re-docking.
- Detached views receive `isFloating: true` in `RedDokiaViewRenderProps`.

## 2. Multi-Monitor OS Browser Pop-out (`popoutView` · `popoutFavicon`)

Detach a view (`controller.popoutView(viewId)`) or group (`controller.popoutGroup(groupId)`) into an OS browser window (`window.open`) while keeping state alive (`isPopout: true`).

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

::: info Popup Blocker & Auto-Recovery
If `window.open` is blocked by the browser, RedDokia safely rolls back and keeps the view in the main window. Closing the OS pop-out window automatically re-docks the view without unmounting it.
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
