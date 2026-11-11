# Overview

`RedDokia` (`reddokia`) is a zero-dependency universal docking layout engine for building multi-panel web workspaces with split views, tab groups, slide-over drawers, floating panels, and popout browser windows across **Vanilla JS/TS (`reddokia`), React (`reddokia/react`), Vue 3 (`reddokia/vue`), and Svelte (`reddokia/svelte`)**. Moving panels across splits or windows preserves mounted component instances and DOM state, keeping 3D canvases, code editors, terminals, and iframes intact.

---

## Core Capabilities

- **Persistent View Portals (Zero-Unmount)**: Views mount into persistent host DOM elements so splitting, docking, floating, and browser popouts do not unmount or reset active components.
- **Persistent Center Workspace (`centerStage`)**: Standard tab groups clean up automatically when their last tab closes, whereas a group marked `centerStage: true` stays in place and renders an empty state (`renderEmptyCenter`).
- **Low-Latency Resizing & Constraints**: Sash dragging updates DOM coordinates directly without React re-renders during pointer movement, enforcing `minWidth`, `maxWidth`, `minHeight`, `maxHeight`, `fixed`, and `snap` rules.
- **Isolated Scoped Styles**: Core styles and `--rd-*` CSS custom properties inject automatically under `.reddokia-root` on import with no extra stylesheet setup or global style conflicts.

---

## Choosing a Component

Choose between the two top-level components based on your layout needs. Both accept the same `views`, `defaultLayout`, and `RedDokiaController` API.

| Aspect | `<RedDokia />` | `<RedDokiaGrid />` |
| :--- | :--- | :--- |
| **Best for** | Full-screen web IDEs, 3D studios, and standalone desktop-style tools | Embedding a docking split grid inside an existing application header or page |
| **Top Bar (`showTopBar`)** | Enabled by default (`View` / `Layout` menus, Undo/Redo, search trigger) | Disabled by default (`false`) |
| **Side Rails (`showEdgeBars`)** | Enabled by default (`left-top`, `left-bottom`, `right-top`, `right-bottom` toggles) | Disabled by default (`false`) |
| **Status Bar (`showStatusBar`)** | Enabled by default (`bottom` slot toggle and active group summary) | Disabled by default (`false`) |
| **Floating, Popouts & Command Palette** | Supported | Supported |

---

## Where to Next

Start with **[Quick Start](./guide/quick-start)** to render your first layout, or jump directly to a specific guide:

- **Layout & Panels**: [Splits & Constraints](./guide/splits-and-constraints) · [Views & Tabs](./guide/views-and-tabs) · [Edge Slots & Drawers](./guide/edge-slots-and-drawers) · [Floating & Popout](./guide/floating-and-popout)
- **Control & Customization**: [Workbench Shell & Commands](./guide/workbench-shell) · [Controller & Persistence](./guide/controller-and-persistence) · [Theming & Localization](./guide/theming-and-i18n) · [Shortcuts & Accessibility](./guide/shortcuts-and-a11y)
- **Deep Dive & Reference**: [Architecture](./guide/architecture) · [API Reference (TypeDoc)](./api/)
- **Interactive Demos**: Try all 32 runnable examples with side-by-side source code in the <a href="../../examples/" target="_blank" rel="noopener">Live Playground ↗</a>.
