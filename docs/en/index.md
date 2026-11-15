# RedDokia Overview

**RedDokia (`reddokia`)** is a **multi-framework docking layout engine** built for web IDEs, 3D/WebGPU studios, data analytics dashboards, and trading terminals.

Powered by a single declarative schema and a zero-dependency core DOM engine, it supports **React · Vue 3 · Svelte 5 · Vanilla TS/JS** natively with zero wrapper boilerplate.

| Framework | Package Entry | Full Workbench | Pure Split Grid |
| :--- | :--- | :--- | :--- |
| **React 18 / 19** | `reddokia/react` | `<RedDokia />` | `<RedDokiaGrid />` |
| **Vue 3** | `reddokia/vue` | `<RedDokia />` | `<RedDokiaGrid />` |
| **Svelte 4 / 5** | `reddokia/svelte` | `<RedDokia />` / `use:redDokia` | `<RedDokiaGrid />` / `use:redDokiaGrid` |
| **Vanilla TS / JS** | `reddokia` | `createRedDokia(el, options)` | `createRedDokiaGrid(el, options)` |

> **<a href="../../examples/" target="_blank" rel="noopener">Open Live Playground ↗</a>** — Run 2 production showcases and 30 interactive steps live across React, Vue, Svelte, and Vanilla runtimes.

---

## Why RedDokia? (3 Core Pillars)

### 1. Zero-Unmount View Preservation
Splitting groups, dragging tabs between panes, detaching panels into floating windows, or popping views out into native OS browser windows (`window.open`) **never unmounts the underlying DOM host (`hostEl`) or component instance**:
- Preserves WebGPU / WebGL / Three.js `<canvas>` contexts without re-initialization
- Keeps Monaco / CodeMirror editor cursor positions and undo stacks intact
- Retains video playback state and terminal scroll buffers

### 2. Zero-Hurdle Declarative Layouts & Smart Auto-Placement
You never have to hand-write deeply nested layout trees just to get started:
- **View-Driven Auto-Layout**: Set `defaultSlot: 'left' | 'center' | 'right' | 'bottom'` on your views and omit `defaultLayout`—RedDokia automatically builds a multi-zone IDE layout.
- **Flat Zone Map Shorthand**: Declare a 4-zone workspace in 5 lines: `{ left: ['explorer'], center: ['editor'], right: ['inspector'], bottom: ['terminal'] }`.
- **Full Split Tree (`RedDokiaSplitSchema`)**: Scale up to arbitrary N-way nested splits, `fixed` pixel panes, min/max constraints, and 2D corner intersection resizing whenever needed.

### 3. Zero-Config Scoped Styles & Complete Workbench Shell
- Scoped `.reddokia-root` styles are automatically injected when the module is imported—no manual CSS bundler setup required.
- Built-in TopBar menus, 5-Slot peripheral `EdgeBar` docks & Slide-Over Drawers, Command Palette (`Ctrl/Cmd+K`), 30-step layout Undo/Redo Time Machine, and `localStorage` auto-persistence (`storageKey`).

---

## 10-Second Component Guide: `<RedDokia />` vs `<RedDokiaGrid />`

Choose between the two entry components based on where the layout lives in your application. Both accept the exact same Props (`views`, `defaultLayout`, etc.) and expose the same `RedDokiaController` API.

| Feature | `<RedDokia />` (`createRedDokia`) | `<RedDokiaGrid />` (`createRedDokiaGrid`) |
| :--- | :--- | :--- |
| **Role** | **Full Application Workbench Shell** | **Embeddable Pure Split-Grid Container** |
| **Top Toolbar (`showTopBar`)** | Shown by default (`true`) | Hidden by default (`false`) |
| **Side Edge Bars (`showEdgeBars`)** | Shown by default (`true`) | Hidden by default (`false`) |
| **Bottom Status Bar (`showStatusBar`)** | Shown by default (`true`) | Hidden by default (`false`) |
| **Best For** | Standalone web IDEs, 3D studios, desktop-grade workspaces | Inside an existing app that already has its own navigation header/sidebar |

---

## Guide Roadmap

Follow the chapters below in order. Every code example provides **React · Vue 3 · Svelte 5 · Vanilla TS** tabs side by side.

1. **[3-Minute Quick Start](./guide/quick-start.md)** — Installation, host container height rules, 10-line auto-layouts, and the 4-File production architecture.
2. **[Layout Recipes](./guide/layout-recipes.md)** — Copy-paste schemas for 2-Column, 3-Column Studio, 4-Zone IDE, and 2×2 Dashboard grids.
3. **[Panels & State Sharing](./guide/panels-and-state.md)** — Sharing state across panels (Context/Pinia/Runes/Params), spawning dynamic tabs, async close guards (`onBeforeCloseView`), and 120fps resize streams.
4. **[Docking, Drawers & Pop-out Windows](./guide/docking-and-windows.md)** — 5-Slot edge sidebars, slide-over drawers, floating windows, and multi-monitor native pop-out windows.
5. **[Custom Slots, Tabs & Menus](./guide/custom-slots-and-menus.md)** — Customizing empty center states, top/status bar slots, custom tabs, group header actions, context menus, command palette, and 57 built-in icons.
6. **[Controller, Persistence & Theming](./guide/controller-and-theming.md)** — Imperative control (`openView`, `applyPreset`), `localStorage` persistence & JSON snapshots, custom theme tokens, localization, and keyboard shortcuts.
7. **[TypeDoc API Reference](./api/index.md)** — Complete specification of all interfaces, type aliases, and controller methods.
