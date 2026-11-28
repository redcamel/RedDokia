# Panels & Zero-Unmount Keep-Alive

> Live Examples: <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · Floating, OS Pop-out &amp; Keep-Alive</a> · <a href="../../../examples/#controller-and-dynamic-views" target="_self">STEP 14 · Dynamic Parameterized Views</a> · <a href="../../../examples/#view-resize-and-geometry" target="_self">STEP 16 · View Resize &amp; Geometry</a>

---

## 1. Zero-Unmount Architecture

RedDokia creates a persistent host DOM container (`hostEl`) per view and **reparents** it whenever a view is dragged across groups, detached to a floating window, or moved into an OS pop-out browser window — without ever unmounting the component.

- **WebGPU / WebGL Canvases**: Continuous rendering with zero context loss
- **Video / Audio / Live Streams**: Playback and connections stay uninterrupted
- **Rich Forms & Editors**: Cursor, scroll position, and local state remain 100% preserved

Set `eagerMount: true` on a `RedDokiaViewSchema` to mount inactive background tabs immediately on startup.

---

## 2. View Render Context (`RedDokiaViewRenderProps`)

Every view (React/Vue/Svelte component or Vanilla `(container, ctx) => ...` mount handler) receives the same `RedDokiaViewRenderProps`:

| Property | Description |
| :--- | :--- |
| `viewId` | Unique ID of the view instance |
| `viewSchema` | Resolved `RedDokiaViewSchema` merged with runtime patches |
| `params` | Custom typed parameters passed when opening dynamic views |
| `width` / `height` | Live viewport dimensions in pixels |
| `active` / `visible` | Whether the view is currently foregrounded/visible |
| `groupId` | Host group ID (`'popout'` when in an OS pop-out window) |
| `controller` | Imperative `RedDokiaController` instance |

---

## 3. Runtime Dynamic Views (`templateId` + `params`)

Register a template once and spawn unlimited parameterized instances at runtime:

```ts
controller.openView('entity-boss-1', {
  templateId: 'entity-template',
  targetGroupId: 'contents',
  title: 'Boss Entity',
  params: { entityName: 'DragonBoss', hp: 950 },
});
```

---

## 4. Resize Events (`onViewResize`)

Synchronize WebGPU canvases or charts cleanly via `onViewResize`:

```tsx
<RedDokia
  views={views}
  layout={layout}
  onViewResize={(events) => {
    const evt = events['live-canvas'];
    if (!evt) return;
    // Resize canvas/chart viewport using evt.width, evt.height, or evt.element
  }}
/>
```
