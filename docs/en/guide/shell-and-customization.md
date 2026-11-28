# Shell, Theming & i18n

> Live Examples: <a href="../../../examples/#edgebar-sidebars" target="_self">STEP 07 · EdgeBar</a> · <a href="../../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a> · <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · Floating &amp; Pop-out</a> · <a href="../../../examples/#group-header-actions" target="_self">STEP 10 · Group Header Actions</a> · <a href="../../../examples/#tab-context-menus" target="_self">STEP 11 · Tab Context Menus</a> · <a href="../../../examples/#themes-and-tokens" target="_self">STEP 18 · Themes &amp; Tokens</a> · <a href="../../../examples/#i18n-and-locale" target="_self">STEP 19 · i18n &amp; Locale</a>

---

## 1. 6-Slot `EdgeBar`, `TopBar`, and `StatusBar`

- **6-Slot `EdgeBar`**: Enable JetBrains/VS Code-style outer tool rails (`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom-left`, `bottom-right`) with `edgeBar: true`. Click icons to expand/collapse drawers or drag icons directly across slots and into the grid.
- **`TopBar` & `StatusBar`**: Declarative `menus`, `logoText`, `title`, and custom `left` / `right` slots built right in.

---

## 2. Custom Group Header Actions (`groupActions`)

Configure global header buttons via `<RedDokia groupActions={...} />`, or override them per active tab using `viewSchema.groupActions` (automatically inherited by dynamic tabs spawned via `templateId`):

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

---

## 3. Tab Context Menus (`tabContextMenu`)

Both global `<RedDokia tabContextMenu={...} />` and per-view `viewSchema.tabContextMenu` share the **exact same unified option (`RedDokiaTabContextMenuOption`)**.

- **Shorthand (`append`)**: Pass an item array or resolver callback to append below the built-in menu.
- **Config object (`{ mode: 'replace', items }`)**: Hide the built-in menu and show only your items (or selectively reuse items from `defaultItems`).
- **Precedence**: `viewSchema.tabContextMenu` takes precedence over the global `tabContextMenu` (and is automatically inherited by `templateId` clones).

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

---

## 4. Theming (`theme` · `themeTokens` · `themes`) & i18n (`locale` · `localeStrings`)

- **Built-in & Custom Themes**: Switch `'dark'`, `'light'`, or any custom theme registered in `themes` live via `controller.setTheme('ocean')`.
- **Token Cascade (`base` → `themeTokens` → `themes[id]`)**:
  - `themeTokens`: shared brand defaults applied across all themes (e.g. `{ islandRadius: '10px' }`).
  - `themes`: named custom theme presets with `base?: 'dark' | 'light'` palette inheritance (also supports per-theme overrides for `'dark'` and `'light'`). Theme-specific tokens override shared `themeTokens`.
- **Localization**: Built-in `'en'`, `'ko'`, and `'ja'` dictionaries (`controller.setLocale('ja')`), plus flat or per-locale `localeStrings` (`{ ko: {...}, en: {...}, ja: {...} }`) overrides.
