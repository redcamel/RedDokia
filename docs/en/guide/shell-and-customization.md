# Shell, Theming & i18n

> Live Examples: [STEP 06 · EdgeBar](../../../examples/#edgebar-sidebars) · [STEP 07 · TopBar & StatusBar](../../../examples/#shell-bars) · [STEP 08 · Group Actions & Context Menus](../../../examples/#tab-context-menus) · [STEP 09 · Themes & i18n](../../../examples/#themes-and-i18n)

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
