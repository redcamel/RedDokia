# Workbench Shell & Context Menus

::: tip Live Examples
- <a href="../../../examples/#edgebar-sidebars" target="_self">STEP 07 · EdgeBar</a>
- <a href="../../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a>
- <a href="../../../examples/#group-header-actions" target="_self">STEP 10 · Group Header Actions</a>
- <a href="../../../examples/#tab-context-menus" target="_self">STEP 11 · Tab Context Menus</a>
:::

## 1. 6-Slot `EdgeBar`, `TopBar`, and `StatusBar`

- **6-Slot `EdgeBar`**: Pin collapsible panels to 6 outer rails (`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `rightBottomEdgeBar`, `bottomLeftEdgeBar`, `bottomRightEdgeBar`) with click-to-toggle and drag-to-move.
- **EdgeBar Icon Context Menu**: Supports Hide, Move to slot (`controller.moveViewToEdgeSlot()`), Float/Pop-out, and label toggle (`controller.setEdgeBarLabelsVisible()`).
- **`TopBar` & `StatusBar`**: Built-in `menus`, `logoText`, `title`, and `left` / `right` custom slots.

## 2. Custom Group Header Actions (`groupActions`)

Set global header buttons via `groupActions`, or override per active tab with `viewSchema.groupActions` (inherited by `templateId` clones).

```tsx
const views = [
  { id: 'global-actions-tab', title: 'Global Actions', component: Panel },
  {
    id: 'per-view-actions-tab',
    title: 'Per-View Actions',
    groupActions: PerViewActions, // Swaps header actions automatically when active
    component: Panel,
  },
];

<RedDokia views={views} layout={layout} groupActions={GlobalGroupActions} />;
```

## 3. Tab Context Menus (`tabContextMenu`)

Global `tabContextMenu` and per-view `viewSchema.tabContextMenu` share the same `RedDokiaTabContextMenuOption` type.

- **Shorthand (`append`)**: Pass an item array or resolver callback to append below the built-in menu.
- **Config object (`{ mode: 'replace', items }`)**: Replaces the built-in menu; optionally cherry-pick items from `defaultItems`.
- **Precedence**: `viewSchema.tabContextMenu` overrides the global setting (inherited by `templateId` clones).

```ts
// 1) Per-view menu on viewSchema (takes precedence over global)
const views = [
  {
    id: 'per-view-menu-tab',
    title: 'Per-View Menu',
    tabContextMenu: {
      mode: 'replace',
      items: ({ defaultItems, viewId, controller }) => [
        {
          id: 'mark-verified',
          label: 'Mark Verified',
          icon: RedDokiaIcons.CheckCircle2,
          action: () => controller.updateView(viewId, { badge: 'OK' }),
        },
        // Optionally reuse selected built-in items from defaultItems
        ...defaultItems.filter((item) => item.id === 'close-tab'),
      ],
    },
  },
];

// 2) Global fallback for views without viewSchema.tabContextMenu
<RedDokia
  views={views}
  layout={layout}
  tabContextMenu={({ viewId, controller }) => [
    {
      id: 'mark-verified',
      label: 'Mark Verified',
      icon: RedDokiaIcons.CheckCircle2,
      dividerBefore: true,
      action: () => controller.updateView(viewId, { badge: 'OK' }),
    },
  ]}
/>
```

## 4. Next: Theming & i18n

For custom `themes`, `themeTokens`, and localization, see [Theming, Design Tokens & i18n](/en/guide/theming-and-i18n).
