# Edge Slots & Drawers

Bind peripheral tool panels to the five outer workbench slots (`edgeSlot`), switch between docked splits and slide-over drawers (`edgeDrawerSlots`), and configure responsive auto-collapse.

---

## Five Peripheral Tool Slots (`edgeSlot`)

`<RedDokiaWorkbench />` provides five named tool-window slots around the central workspace. Assigning `edgeSlot` to a group in `defaultLayout` binds it to the corresponding left/right rail or bottom status bar toggle.

```text
┌────────┬──────────────────────────────┬────────┐
│left-top│                              │right-  │
│        │         centerStage          │top     │
├────────┤      (Center Workspace)      ├────────┤
│left-   │                              │right-  │
│bottom  ├──────────────────────────────┤bottom  │
│        │            bottom            │        │
└────────┴──────────────────────────────┴────────┘
```

| `edgeSlot` Value | Rail Location | Typical Use |
| :--- | :--- | :--- |
| `'left-top'` | Top of left rail (`Ctrl/Cmd + B`) | File explorer, project tree, scene hierarchy |
| `'left-bottom'` | Bottom of left rail | Document outline, bookmarks, layer list |
| `'right-top'` | Top of right rail | Property inspector, AI assistant |
| `'right-bottom'` | Bottom of right rail | History, live state inspector |
| `'bottom'` | Bottom status bar (`Ctrl/Cmd + J`) | Terminal, console logs, asset browser |

Users can also drag any tab onto an outer rail bucket to dock it directly into that tool slot.

---

## Docked Splits vs Slide-Over Drawers (`edgeDrawerSlots`)

Each `edgeSlot` can operate in one of two presentation modes:

1. **Docked Split Mode (default)**: Expanding the slot allocates space inside the split grid and resizes adjacent panes.
2. **Slide-Over Drawer Mode**: Expanding the slot opens an overlay drawer above the workspace without changing the pixel width or height of `centerStage`.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  edgeDrawerSlots={['right-top', 'bottom']}
/>
```

At runtime, users can click the drawer pin toggle in the group header or you can call `controller.toggleEdgeSlotDrawer('right-top')` programmatically.

---

## Responsive Auto-Collapse (`responsiveCollapse`)

Automatically fold outer panels in priority order as the viewport narrows, and restore them once the container grows past a dead-band margin (`hysteresisPx`, `32px` by default) to prevent layout flicker.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  responsiveCollapse={{
    enabled: true,
    rightCollapseWidth: 920,   // Folds right sidebar below 920px width
    leftCollapseWidth: 680,    // Folds left sidebar below 680px width
    bottomCollapseHeight: 480, // Folds bottom panel below 480px height
    hysteresisPx: 32
  }}
/>
```

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step06-edge-slots" target="_blank" rel="noopener">Step 06 · 5-Zone EdgeBar Slots ↗</a>
  - <a href="../../../examples/#step07-slide-drawer" target="_blank" rel="noopener">Step 07 · Slide-Over Overlay Drawers ↗</a>
  - <a href="../../../examples/#step28-responsive-collapse" target="_blank" rel="noopener">Step 28 · Responsive Auto-Collapse ↗</a>
- **API Reference**: [`EdgeSlot`](../api/type-aliases/EdgeSlot) · [`ResponsiveCollapsePolicy`](../api/interfaces/ResponsiveCollapsePolicy)
