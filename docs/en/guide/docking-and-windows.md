# Docking, Drawers & Pop-out Windows

Learn how to configure the 5 peripheral `EdgeSlot` docks, **Slide-Over Drawers (`edgeDrawerSlots`)** that open without shrinking the central viewport, **Floating Windows**, and **Multi-Monitor Native Pop-out Windows (`window.open`)**.

**Related Live Examples**
- <a href="../../../examples/#step06-edge-slots" target="_blank" rel="noopener">5-Slot Edge Docking (`#step06-edge-slots`) ↗</a>
- <a href="../../../examples/#step07-slide-over-drawers" target="_blank" rel="noopener">Slide-Over Drawers (`#step07-slide-over-drawers`) ↗</a>
- <a href="../../../examples/#step11-compass-docking" target="_blank" rel="noopener">5-Zone Compass Docking (`#step11-compass-docking`) ↗</a>
- <a href="../../../examples/#step23-floating-windows" target="_blank" rel="noopener">Floating Windows (`#step23-floating-windows`) ↗</a>
- <a href="../../../examples/#step24-popout-window" target="_blank" rel="noopener">Multi-Monitor Pop-out (`#step24-popout-window`) ↗</a>

---

## 1. 5-Slot Peripheral Sidebar Docking (`EdgeSlot`)

`<RedDokia />` provides 5 dedicated peripheral slots (`EdgeSlot`) wired to the left/right `EdgeBar` rails and the bottom `StatusBar`:
- Top-Left: `'left-top'`
- Bottom-Left: `'left-bottom'`
- Top-Right: `'right-top'`
- Bottom-Right: `'right-bottom'`
- Bottom Full-Width: `'bottom'`

```ts
// Option 1: Declare all 5 edge slots at once with the Flat Zone Shorthand
export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],       // 'left-top'
  leftBottom: ['outline'],  // 'left-bottom'
  center: ['viewport'],     // Central document stage
  right: ['inspector'],     // 'right-top'
  rightBottom: ['history'], // 'right-bottom'
  bottom: ['terminal'],     // 'bottom'
};

// Option 2: Dock or toggle an EdgeSlot programmatically at runtime
controller.dockViewToEdge('terminal', 'bottom');
controller.toggleEdgeSlot('left-top'); // Toggle open / collapsed
```

---

## 2. Slide-Over Drawer Mode (`edgeDrawerSlots`)

By default, `EdgeSlot` groups are **Pinned**, splitting the main grid space.
Adding a slot to `edgeDrawerSlots` turns it into a **Slide-Over Drawer** that glides over the workspace without resizing the central viewport and automatically closes on outside click.

::: code-group

```tsx [React]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  edgeDrawerSlots={['right-top', 'bottom']}
/>
```

```vue [Vue 3]
<RedDokia
  :defaultLayout="LAYOUT"
  :views="VIEWS"
  :edgeDrawerSlots="['right-top', 'bottom']"
/>
```

```svelte [Svelte 5]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  edgeDrawerSlots={['right-top', 'bottom']}
/>
```

```ts [Vanilla TS]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  edgeDrawerSlots: ['right-top', 'bottom'],
});
```

:::

Users can also toggle between Pinned and Drawer mode at runtime via the group header icon or controller API:
```ts
controller.toggleEdgeSlotDrawer('right-top');
```

---

## 3. Zero-Unmount Floating Windows

Drag any tab or group header into open space (hold `Alt` while dragging to bypass dock snapping and float immediately), or use the context menu / controller API to detach a panel into a **Floating Window** above the grid:

- **8-direction edge & corner resizing** with snap guides
- **Titlebar double-click / button Roll-up (shade)** and **Maximize**
- Drag tabs onto another floating window's tab bar to **merge into a multi-tab floating window**

```ts
// Float a single view at specific pixel coordinates
controller.floatView('shader-preview', {
  left: 160,
  top: 100,
  width: 520,
  height: 360,
});

// Float an entire multi-tab group at once
controller.floatGroup('group-inspector', {
  left: 240,
  top: 120,
  width: 420,
  height: 500,
});

// Redock a floating view back into the main grid
controller.redockFloatingView('shader-preview');
```

---

## 4. Multi-Monitor Browser Pop-out Windows (`window.open` Portal)

In dual-monitor setups, users can detach preview viewports, inspectors, or log monitors into a native OS browser window:
- All CSS variables (theme tokens) and stylesheets from the main workbench are **automatically mirrored in real time** into the pop-out window.
- Because RedDokia **moves the exact same DOM host (`hostEl`)** into the child window, internal component state and `<canvas>` contexts are never reset.
- Closing the OS pop-out window (`X`) **automatically returns the panel to its original dock position** in the main workbench.

```ts
// 1. Pop a single view out into a native OS browser window
controller.popoutView('webgpu-viewport', { width: 960, height: 640 });

// 2. Pop an entire multi-tab group out into a browser window
controller.popoutGroup('group-logs', { width: 840, height: 540 });

// 3. Recall a popped-out view back into the main workbench
controller.dockBackPopoutView('webgpu-viewport');
```

::: tip Browser Popup Blocker Note
Because `popoutView()` and `popoutGroup()` call `window.open()` under the hood, invoke them inside a direct user click (`onClick`) handler so browser popup blockers allow the window.
:::
