# Floating & Popout

Detach tabs or entire groups into in-app floating windows or native OS browser popout windows across multiple monitors.

---

## Floating Windows (`floatView` · `floatGroup`)

Floating windows sit above the docking grid within the same browser viewport and support 8-direction border resizing, title-bar roll-up collapse, full-stage maximize, and re-docking.

- **Pointer Gesture**: Hold `Alt` while dragging a tab to bypass dock snapping, or choose **Float Window** from the tab right-click menu.
- **Imperative API**: Call `controller.floatView` or `controller.floatGroup`.

```ts
// Detach a single view into a floating window
controller.floatView('viewport-3d', {
  left: 120,
  top: 80,
  width: 560,
  height: 380
});

// Detach all tabs in a group together
controller.floatGroup('inspector-group', { width: 420, height: 500 });

// Re-dock a floating window back into the grid
const floating = controller.getLayoutState().floatingGroups?.[0];
if (floating) {
  controller.redockFloatingGroup(floating.id);
}
```

---

## Multi-Monitor Browser Popouts (`popoutView` · `popoutGroup`)

While floating windows stay inside the main browser tab, **popout windows** open a separate OS browser window (`window.open`) that users can move onto secondary monitors.

- Theme tokens (`dark` / `light`), scoped stylesheets, and tab metadata (`dirty`, `badge`, `pinned`) stay synchronized with the main window.
- Because `RedDokia` moves the view's persistent portal host node into the child window's `document`, popping a view out and docking it back does not unmount its React component.

::: warning Browser Popup Blockers
Browsers block `window.open` calls triggered inside asynchronous timers or network callbacks. Always call `popoutView` and `popoutGroup` synchronously inside a direct user interaction handler such as `onClick`.
:::

```tsx
<button
  onClick={() =>
    controller.popoutView('shader-preview', { width: 720, height: 520 })
  }
>
  Open in Separate Monitor Window
</button>
```

### Recalling Popout Tabs (`dockBackPopoutView`)
- Closing the OS popout window automatically returns all of its tabs to the main workbench.
- To recall tabs programmatically, call `controller.dockBackPopoutView(viewId, preferredGroupId, singleTabOnly)`. Pass `true` for `singleTabOnly` to return a single tab from a multi-tab popout window while leaving the remaining tabs open.

::: tip Referencing `window` Inside Popout Views
When a view moves into a popout window, its DOM nodes belong to `element.ownerDocument.defaultView`. Prefer reading `ref.current?.ownerDocument.defaultView` instead of the global `window` object when attaching window-level pointer or resize listeners inside custom views.
:::

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step22-zero-unmount" target="_blank" rel="noopener">Step 22 · Persistent Portal Keep-Alive ↗</a>
  - <a href="../../../examples/#step23-floating-windows" target="_blank" rel="noopener">Step 23 · Floating Windows & Roll-up ↗</a>
  - <a href="../../../examples/#step24-popout-portal" target="_blank" rel="noopener">Step 24 · Multi-Monitor OS Popout Windows ↗</a>
- **API Reference**: [`RedDokiaFloatingGroup`](../api/interfaces/RedDokiaFloatingGroup) · [`RedDokiaPopoutWindow`](../api/interfaces/RedDokiaPopoutWindow)
