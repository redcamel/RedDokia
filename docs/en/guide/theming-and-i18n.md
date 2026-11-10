# Theming & Localization

Customize colors, spacing, and typography through scoped CSS custom properties (`--rd-*`) and configure built-in UI localization (`'en'` / `'ko'`).

---

## Scoped Style Isolation

All `RedDokia` rules are scoped inside `.reddokia-root` and use zero-specificity `:where(...)` resets.

- Host application styles, Tailwind utilities, and CSS Modules are not affected by `RedDokia`.
- Custom panel components rendered inside a workspace can reference `--rd-*` CSS variables directly to match active theme surfaces, borders, and text colors.

---

## Switching & Customizing Themes (`RedDokiaTheme`)

`RedDokia` ships with `'dark'` (default) and `'light'` themes. Set `defaultThemeId` for initial load and call `controller.setTheme('light')` to switch at runtime.

Pass `customTheme` to override specific tokens on top of the active theme, or pass `themes` to register additional named themes.

```tsx
<RedDokiaWorkbench
  defaultThemeId="dark"
  customTheme={{
    islandGap: 4,
    islandRadius: '8px',
    accent: '#6366f1',
    accentTeal: '#14b8a6',
    editorBg: '#0f1117',
    panelBg: '#141720'
  }}
  views={views}
  defaultLayout={defaultLayout}
/>
```

### Theme Properties & CSS Custom Properties

| `RedDokiaTheme` Key | CSS Variable | Purpose |
| :--- | :--- | :--- |
| `shellBg` | `--rd-shell-bg` | Outer workbench canvas background visible in island gaps |
| `toolbarBg` | `--rd-toolbar-bg` | Top bar and bottom status bar background |
| `stripeBg` | `--rd-stripe-bg` | Left and right peripheral rail background |
| `groupHeaderBg` | `--rd-group-header-bg` | Group tab bar background |
| `editorBg` | `--rd-editor-bg` | Center document group content background |
| `panelBg` | `--rd-panel-bg` | Tool panel content background |
| `tabActiveBg` | `--rd-tab-active-bg` | Selected active tab background |
| `border` | `--rd-border` | Primary group, toolbar, and menu border stroke |
| `accent` | `--rd-accent` | Active tab indicator and focus ring color |
| `accentTeal` | `--rd-accent-teal` | Secondary accent for drawers and floating windows |
| `textMain` / `textMuted` | `--rd-text-main` / `--rd-text-muted` | Primary and secondary foreground text colors |
| `islandGap` / `islandRadius` | `--rd-island-radius` | Pixel gap between groups (`0` for flush borders) and corner radius |
| `fontSans` / `fontMono` | `--rd-font-sans` / `--rd-font-mono` | UI sans-serif font stack and monospace shortcut/badge font stack |
| `colorWarning` / `colorSuccess` / `colorDanger` | `--rd-color-warning` / `--rd-color-success` / `--rd-color-danger` | Semantic status colors for dirty dots, confirmations, and destructive actions |

---

## Localization (`locale` & `localeStrings`)

Built-in menus, tab context menus, the Command Palette, status bar labels, and drag HUD hints include English (`'en'`) and Korean (`'ko'`) translations.

- Pass `locale="en"` or `locale="ko"` and switch dynamically with `controller.setLocale('en')`.
- Override individual labels without replacing the entire dictionary via `localeStrings`.

```tsx
<RedDokiaWorkbench
  locale="en"
  localeStrings={{
    emptyCenterMessage: 'Select a file from the Explorer to start editing.',
    palettePlaceholder: 'Search files or workspace commands...'
  }}
  views={views}
  defaultLayout={defaultLayout}
/>
```

---

## See Also

- **Live Example**: <a href="../../../examples/#step29-themes-i18n" target="_blank" rel="noopener">Step 29 · Custom Theme Tokens & Runtime i18n ↗</a>
- **API Reference**: [`RedDokiaTheme`](../api/interfaces/RedDokiaTheme) · [`REDDOKIA_THEMES`](../api/variables/REDDOKIA_THEMES) · [`RedDokiaLocaleStrings`](../api/interfaces/RedDokiaLocaleStrings)
