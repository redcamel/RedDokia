# RedDokia Documentation

**RedDokia** is a **Zero-Dependency, universal docking layout engine** built for professional web workbenches — including Web IDEs, 3D/WebGPU editors, financial trading terminals, and BI dashboards.

::: tip 4 Frameworks · 1 Identical Schema
Write your `layoutSchema` and `viewsSchema` once and run them identically across **Vanilla TypeScript, React 18/19, Vue 3, and Svelte 4/5**.
:::

---

## Core Capabilities

| Capability | Highlights |
| :--- | :--- |
| **Zero-Unmount Keep-Alive** | Reparents persistent host DOM elements (`Element.moveBefore` when available) across splits, floating tear-offs, and OS multi-monitor pop-outs — keeping **WebGPU canvases, media streams, and form state 100% intact**. |
| **All-in-One Workbench Shell** | Built-in 6-slot `EdgeBar` (with icon right-click Move-to & label toggle), `TopBar`, `StatusBar`, global/per-view `groupActions`, customizable `tabContextMenu`, and **28 chrome SVG icons** (plus inline SVG, URLs, and framework icon components). |
| **Custom Themes & Token Cascade** | Register named themes (`themes`) inheriting `dark`/`light` via `base`, with predictable specificity: `base` → `themeTokens` → `themes[id]` (automatically synced to OS pop-out windows). |
| **Open i18n (`en` · `ko` · `ja` + Custom)** | Built-in English, Korean, and Japanese dictionaries plus arbitrary custom locale codes (`fr`, `zh-CN`, etc.) via `setLocale()` and per-locale `localeStrings` maps. |
| **120fps Zero-Allocation Core** | TypedArray geometry solver, memoized store, 1-frame batched `onViewResize(events)` with host DOM `element`, and buffer-reusing drag/resize managers. |
| **Enterprise Strict CSP** | Static `reddokia/style.css` (`injectStyles: false`) and automatic `styleNonce` propagation (including pop-out windows). |

---

## Interactive Playground Curriculum (20 Steps + 2 Showcases)

Every tutorial step runs live across **React, Vue 3, Svelte 5, and Vanilla TS** side-by-side with inspectable source code.

### Track 1 · Core Layout & Constraints (`STEP 01–06`)

- <a href="../../examples/#quickstart" target="_self">STEP 01 · Quickstart</a>
- <a href="../../examples/#multi-tab-groups" target="_self">STEP 02 · Multi-Tab Groups</a>
- <a href="../../examples/#row-and-col-splits" target="_self">STEP 03 · Row &amp; Col Splits</a>
- <a href="../../examples/#size-constraints" target="_self">STEP 04 · Size Constraints</a>
- <a href="../../examples/#empty-contents" target="_self">STEP 05 · Empty Contents</a>
- <a href="../../examples/#locked-and-headerless" target="_self">STEP 06 · Locked &amp; Headerless</a>

### Track 2 · Workbench Shell & Multi-Window (`STEP 07–09`)

- <a href="../../examples/#edgebar-sidebars" target="_self">STEP 07 · EdgeBar Sidebars</a>
- <a href="../../examples/#shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a>
- <a href="../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · Floating, Pop-out &amp; Keep-Alive</a>

### Track 3 · Tab & Group Interactions (`STEP 10–13`)

- <a href="../../examples/#group-header-actions" target="_self">STEP 10 · Group Header Actions</a>
- <a href="../../examples/#tab-context-menus" target="_self">STEP 11 · Tab Context Menus</a>
- <a href="../../examples/#tab-states-and-bulk-close" target="_self">STEP 12 · Tab States &amp; Bulk Close</a>
- <a href="../../examples/#close-guard" target="_self">STEP 13 · Async Close Guard</a>

### Track 4 · Themes, i18n & Persistence (`STEP 14–16`)

- <a href="../../examples/#themes-and-tokens" target="_self">STEP 14 · Themes &amp; Tokens</a>
- <a href="../../examples/#i18n-and-locale" target="_self">STEP 15 · i18n &amp; Locale</a>
- <a href="../../examples/#persistence" target="_self">STEP 16 · Persistence &amp; Snapshots</a>

### Track 5 · External Resize, Control & DnD (`STEP 17–20`)

- <a href="../../examples/#view-resize-and-geometry" target="_self">STEP 17 · External Resize (onViewResize)</a>
- <a href="../../examples/#controller-and-dynamic-views" target="_self">STEP 18 · External Control Commands</a>
- <a href="../../examples/#native-file-drop" target="_self">STEP 19 · OS Local File Drop &amp; Preview (onExternalNativeDrop)</a>
- <a href="../../examples/#external-drag-and-drop" target="_self">STEP 20 · External Palette Drag (startExternalDrag)</a>

### Interactive Showcases (`SHOWCASE 01–02`)

- <a href="../../examples/#mini-canvas-editor" target="_self">SHOWCASE 01 · Mini Canvas Editor</a>
- <a href="../../examples/#markdown-note-ide" target="_self">SHOWCASE 02 · Markdown Note IDE</a>

---

## Where to Start

- [3-Minute Quick Start](/en/guide/quick-start) — Mount RedDokia in React, Vue 3, Svelte 5, or Vanilla TS
- [Theming, Tokens & i18n](/en/guide/theming-and-i18n) — Custom `themes` cascade and `en` / `ko` / `ja` localization
- [API Reference](/en/api/) — Complete TypeDoc specification
