# Shell, Theming & i18n

> Live Examples: <a href="../../../examples/#edgebar-sidebars" target="_self">STEP 07 · EdgeBar</a> · <a href="../../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a> · <a href="../../../examples/#group-header-actions" target="_self">STEP 09 · Group Header Actions</a> · <a href="../../../examples/#tab-context-menus" target="_self">STEP 10 · Tab Context Menus</a> · <a href="../../../examples/#themes-and-tokens" target="_self">STEP 19 · Themes &amp; Tokens</a> · <a href="../../../examples/#i18n-and-locale" target="_self">STEP 20 · i18n &amp; Locale</a>

---

## 1. 6-Slot `EdgeBar`, `TopBar`, and `StatusBar`

- **6-Slot `EdgeBar`**: Enable JetBrains/VS Code-style outer tool rails (`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom-left`, `bottom-right`) with `edgeBar: true`. Click icons to expand/collapse drawers or drag icons directly across slots and into the grid.
- **`TopBar` & `StatusBar`**: Declarative `menus`, `logoText`, `title`, and custom `renderLeft` / `renderRight` slots built right in.

---

## 2. Custom Group Header Actions (`renderGroupActions`)

Inject custom buttons (e.g. `+ New Tab`, `Split`, `Filter`) into the right action area of every group header across Vanilla, React, Vue, and Svelte:

```tsx
<RedDokia
  views={views}
  layout={layout}
  renderGroupActions={({ groupId, activeViewId, controller }) => (
    <button
      type="button"
      className="rd-group-action-btn"
      onClick={() => controller.splitGroup(groupId, 'horizontal')}
    >
      Split
    </button>
  )}
/>
```

---

## 3. Tab Context Menu Extensions (`getTabContextMenuItems`)

Append domain-specific actions to the built-in tab right-click menu:

```ts
getTabContextMenuItems={({ viewId, controller }) => [
  {
    id: 'mark-verified',
    label: 'Mark Verified',
    icon: RedDokiaIcons.CheckCircle2,
    dividerBefore: true,
    action: () => controller.updateView(viewId, { badge: 'OK' }),
  },
]}
```

---

## 4. Theming (`defaultThemeId` · `customTheme`) & i18n (`locale` · `localeStrings`)

- **Built-in Themes**: `'dark'` and `'light'` — switch live via `controller.setTheme('light')`.
- **Design Token Overrides**: pass `customTheme` (e.g. `{ accent: '#6366f1', islandRadius: '10px' }`)
- **Localization**: Built-in `'en'` and `'ko'` dictionaries (`controller.setLocale('ko')`) plus granular `localeStrings` overrides.
