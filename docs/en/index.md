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
| **All-in-One Workbench Shell** | Built-in 6-slot `EdgeBar` (with icon right-click Move-to & label toggle), `TopBar`, `StatusBar`, global/per-view `groupActions`, customizable `tabContextMenu`, and **49 curated SVG icons**. |
| **Custom Themes & Token Cascade** | Register named themes (`themes`) inheriting `dark`/`light` via `base`, with predictable specificity: `base` → `themeTokens` → `themes[id]` (automatically synced to OS pop-out windows). |
| **Built-in i18n (`en` · `ko` · `ja`)** | Runtime `setLocale()` switching across English, Korean, and Japanese, plus flat or per-locale `localeStrings` overrides (`{ ko, en, ja }`). |
| **120fps Zero-Allocation Core** | TypedArray geometry solver, memoized store, 1-frame batched `onViewResize(events)` with host DOM `element`, and buffer-reusing drag/resize managers. |
| **Enterprise Strict CSP** | Static `reddokia/style.css` (`injectStyles: false`) and automatic `styleNonce` propagation (including pop-out windows). |

---

## Interactive Playground Curriculum (19 Steps + 2 Showcases)

Every tutorial step runs live across **React, Vue 3, Svelte 5, and Vanilla TS** side-by-side with inspectable source code.

| Track | Steps | Live Playground Links |
| :--- | :--- | :--- |
| **Track 1 · Core Layout & Constraints** | `STEP 01–06` | <a href="../../examples/#quickstart" target="_self">01 Quickstart</a> · <a href="../../examples/#multi-tab-groups" target="_self">02 Multi-Tab Groups</a> · <a href="../../examples/#row-and-col-splits" target="_self">03 Row &amp; Col Splits</a> · <a href="../../examples/#size-constraints" target="_self">04 Size Constraints</a> · <a href="../../examples/#empty-contents" target="_self">05 Empty Contents</a> · <a href="../../examples/#locked-and-headerless" target="_self">06 Locked &amp; Headerless</a> |
| **Track 2 · Workbench Shell & Multi-Window** | `STEP 07–09` | <a href="../../examples/#edgebar-sidebars" target="_self">07 EdgeBar Sidebars</a> · <a href="../../examples/#shell-bars" target="_self">08 TopBar &amp; StatusBar</a> · <a href="../../examples/#floating-and-state-keepalive" target="_self">09 Floating, Pop-out &amp; Keep-Alive</a> |
| **Track 3 · Tab & Group Interactions** | `STEP 10–13` | <a href="../../examples/#group-header-actions" target="_self">10 Group Header Actions</a> · <a href="../../examples/#tab-context-menus" target="_self">11 Tab Context Menus</a> · <a href="../../examples/#tab-states-and-bulk-close" target="_self">12 Tab States &amp; Bulk Close</a> · <a href="../../examples/#close-guard" target="_self">13 Async Close Guard</a> |
| **Track 4 · Themes, i18n & Persistence** | `STEP 14–16` | <a href="../../examples/#themes-and-tokens" target="_self">14 Themes &amp; Tokens</a> · <a href="../../examples/#i18n-and-locale" target="_self">15 i18n &amp; Locale</a> · <a href="../../examples/#persistence" target="_self">16 Persistence &amp; Snapshots</a> |
| **Track 5 · External Host Integration** | `STEP 17–19` | <a href="../../examples/#controller-and-dynamic-views" target="_self">17 External Controller &amp; Dynamic Views</a> · <a href="../../examples/#external-drag-and-drop" target="_self">18 External Drag &amp; OS File Drop</a> · <a href="../../examples/#view-resize-and-geometry" target="_self">19 External Resize (onViewResize)</a> |
| **Interactive Showcases** | `SHOWCASE 01–02` | <a href="../../examples/#mini-canvas-editor" target="_self">01 Mini Canvas Editor</a> · <a href="../../examples/#markdown-note-ide" target="_self">02 Markdown Note IDE</a> |

---

## Where to Start

- [3-Minute Quick Start](/en/guide/quick-start) — Mount RedDokia in React, Vue 3, Svelte 5, or Vanilla TS
- [Theming, Tokens & i18n](/en/guide/theming-and-i18n) — Custom `themes` cascade and `en` / `ko` / `ja` localization
- [API Reference](/en/api/) — Complete TypeDoc specification
