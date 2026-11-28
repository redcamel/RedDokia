# Panels, Keep-Alive & Resize Events

::: tip Live Examples
- <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · Floating, OS Pop-out &amp; Keep-Alive</a>
- <a href="../../../examples/#controller-and-dynamic-views" target="_self">STEP 17 · Dynamic Parameterized Views</a>
- <a href="../../../examples/#view-resize-and-geometry" target="_self">STEP 19 · External Resize (onViewResize)</a>
:::

---

## 1. Zero-Unmount Keep-Alive Architecture

RedDokia creates one persistent host DOM element (`div.rd-view-host`) per mounted view and **reparents** it (using `Element.moveBefore()` when supported by the browser) whenever the view moves across split groups, floating windows, or native OS pop-out windows.

::: tip Zero State Loss
React/Vue/Svelte component state, WebGPU/WebGL canvases, video playback, and form inputs survive splits, floating tear-offs, and multi-monitor pop-out roundtrips without unmounting.
:::

---

## 2. View Render Props (`RedDokiaViewRenderProps`)

Every view component receives these live props:

| Prop | Type | Description |
| :--- | :--- | :--- |
| `viewId` | `string` | Unique view identifier |
| `viewSchema` | `RedDokiaViewSchema` | Active view schema (including runtime `updateView` patches) |
| `groupId` | `string` | Host docked group or floating window ID |
| `active` | `boolean` | `true` when this tab is the active tab of its group |
| `visible` | `boolean` | `true` when currently visible on screen (not hidden in a collapsed EdgeBar or background tab) |
| `isFloating` | `boolean` | `true` when detached inside an in-app floating window |
| `isPopout` | `boolean` | `true` when detached inside a native OS browser pop-out window |
| `width` / `height` | `number` | Solved pixel dimensions of the view body |
| `params` | `TParams` | Custom parameters (e.g. `{ entityId: 42 }`) |
| `layoutState` | `RedDokiaLayoutState` | Reactive workbench state (`themeId`, `activeGroupId`, `rootGrid`, etc.) |
| `geometry` | `RedDokiaSolvedGeometry` | Full solved layout geometry (`viewRects`, `groupRects`, `sashes`) |
| `controller` | `RedDokiaController` | Imperative workbench controller |

---

## 3. Dynamic Parameterized Views (`templateId` + `params`)

Register one reusable template view and spawn unlimited parameterized instances at runtime:

```ts
controller.openView('entity-dragon', {
  templateId: 'entity-detail',
  title: 'Dragon Boss',
  params: { entityId: 'dragon', hp: 9999 },
});
```

---

## 4. External Resize Events (`onViewResize`)

When any visible view changes size, RedDokia delivers a **1-frame batched, `viewId`-keyed map** (`Readonly<Record<string, RedDokiaResizeEvent>>`) to the host outside RedDokia — including the persistent host DOM `element` so external engines (WebGPU, Three.js, ECharts) can query `evt.element?.querySelector('canvas')` directly.

| Field | Type | Description |
| :--- | :--- | :--- |
| `viewId` / `groupId` | `string` | Resized view and host group IDs |
| `left` / `top` | `number` | Position relative to workbench stage (px) |
| `width` / `height` | `number` | Solved pixel dimensions (px) |
| `element` | `HTMLElement \| null` | Persistent `div.rd-view-host` DOM element (works in docked, floating, and pop-out windows) |

::: code-group

```tsx [React]
<RedDokia
  views={views}
  layout={layout}
  onViewResize={(events) => {
    const evt = events['live-canvas'];
    if (!evt) return;
    const canvas = evt.element?.querySelector('canvas');
    // Sync WebGPU / chart viewport with evt.width, evt.height, or canvas.clientWidth
  }}
/>
```

```vue [Vue 3]
<template>
  <RedDokia
    :views="views"
    :layout="layout"
    @view-resize="(events) => handleResize(events)"
  />
</template>
```

```svelte [Svelte 5]
<RedDokia
  views={views}
  layout={layout}
  onViewResize={(events) => handleResize(events)}
/>
```

```ts [Vanilla TS]
const dock = new RedDokia(container, {
  views,
  layout,
  onViewResize(events) {
    const evt = events['live-canvas'];
    if (evt?.element) {
      const canvas = evt.element.querySelector('canvas');
      // Resize external renderer cleanly
    }
  },
});
```

:::
