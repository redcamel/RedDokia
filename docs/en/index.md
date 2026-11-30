# RedDokia Documentation

**RedDokia** is a zero-dependency docking workbench engine for Vanilla TS/JS, React 18/19, Vue 3, and Svelte 5—powered by a single schema that never unmounts your panels.

```bash
npm install reddokia
```

<div class="rd-doc-hub-grid">
  <a class="rd-doc-hub-card" href="./guide/quick-start">
    <span class="rd-doc-hub-badge">START</span>
    <span class="rd-doc-hub-title">3-Minute Quick Start</span>
    <span class="rd-doc-hub-desc">Install and mount your first docking workbench.</span>
  </a>
  <a class="rd-doc-hub-card" href="../../examples/" target="_self">
    <span class="rd-doc-hub-badge">TUTORIALS</span>
    <span class="rd-doc-hub-title">20-Step Live Tutorials</span>
    <span class="rd-doc-hub-desc">Try features live and compare React, Vue 3, Svelte 5, and Vanilla source.</span>
  </a>
  <a class="rd-doc-hub-card" href="./api/">
    <span class="rd-doc-hub-badge">API</span>
    <span class="rd-doc-hub-title">API Reference</span>
    <span class="rd-doc-hub-desc">Controller methods, schemas, events, and theme tokens.</span>
  </a>
</div>

---

## Key Features

| Feature | Summary |
| :--- | :--- |
| **State-Preserving Docking** | Reparents host DOM nodes across splits, floating windows, and OS pop-outs without unmounting canvases or inputs. |
| **Workbench Shell** | Built-in 6-slot `EdgeBar`, `TopBar`, `StatusBar`, group actions, and tab context menus. |
| **Themes & Open i18n** | Custom themes inheriting `dark`/`light`, CSS tokens, and `en` · `ko` · `ja` + custom locales. |
| **Resize & Persistence** | Live panel resize detection (`onViewResize`), `storageKey` auto-save, and JSON snapshot backup/restore. |
| **Strict CSP** | Static `reddokia/style.css` (`injectStyles: false`) and `styleNonce` propagation. |

---

## Live Curriculum (20 Steps + 4 Showcases)

### Track 1 · Core Layout & Constraints (`STEP 01–06`)

- <a href="../../examples/?step=quickstart" target="_self">STEP 01 · Quickstart</a>
- <a href="../../examples/?step=multi-tab-groups" target="_self">STEP 02 · Multi-Tab Groups</a>
- <a href="../../examples/?step=row-and-col-splits" target="_self">STEP 03 · Row &amp; Col Splits</a>
- <a href="../../examples/?step=size-constraints" target="_self">STEP 04 · Size Constraints</a>
- <a href="../../examples/?step=empty-contents" target="_self">STEP 05 · Empty Contents</a>
- <a href="../../examples/?step=locked-and-headerless" target="_self">STEP 06 · Locked &amp; Headerless</a>

### Track 2 · Workbench Shell & Multi-Window (`STEP 07–09`)

- <a href="../../examples/?step=edgebar-sidebars" target="_self">STEP 07 · EdgeBar Sidebars</a>
- <a href="../../examples/?step=shell-bars" target="_self">STEP 08 · TopBar &amp; StatusBar</a>
- <a href="../../examples/?step=floating-and-state-keepalive" target="_self">STEP 09 · Floating, Pop-out &amp; Keep-Alive</a>

### Track 3 · Tab & Group Interactions (`STEP 10–13`)

- <a href="../../examples/?step=group-header-actions" target="_self">STEP 10 · Group Header Actions</a>
- <a href="../../examples/?step=tab-context-menus" target="_self">STEP 11 · Tab Context Menus</a>
- <a href="../../examples/?step=tab-states-and-bulk-close" target="_self">STEP 12 · Tab States &amp; Bulk Close</a>
- <a href="../../examples/?step=close-guard" target="_self">STEP 13 · Tab Close Guard</a>

### Track 4 · Themes, i18n & Persistence (`STEP 14–16`)

- <a href="../../examples/?step=themes-and-tokens" target="_self">STEP 14 · Themes &amp; Tokens</a>
- <a href="../../examples/?step=i18n-and-locale" target="_self">STEP 15 · i18n &amp; Locale</a>
- <a href="../../examples/?step=persistence" target="_self">STEP 16 · Persistence &amp; Snapshots</a>

### Track 5 · External Resize, Control & DnD (`STEP 17–20`)

- <a href="../../examples/?step=view-resize-and-geometry" target="_self">STEP 17 · External Resize (onViewResize)</a>
- <a href="../../examples/?step=controller-and-dynamic-views" target="_self">STEP 18 · External Control Commands</a>
- <a href="../../examples/?step=native-file-drop" target="_self">STEP 19 · OS Local File Drop &amp; Preview (onExternalNativeDrop)</a>
- <a href="../../examples/?step=external-drag-and-drop" target="_self">STEP 20 · External Palette Drag (startExternalDrag)</a>

### Interactive Showcases (`SHOWCASE 01–04`)

- <a href="../../examples/?step=mini-canvas-editor" target="_self">SHOWCASE 01 · Mini Canvas Editor</a>
- <a href="../../examples/?step=markdown-note-ide" target="_self">SHOWCASE 02 · Markdown Note IDE</a>
- <a href="../../examples/?step=redgpu-webgpu-studio" target="_self">SHOWCASE 03 · Simple 3D Studio - RedGPU (WebGPU Zero-Unmount)</a>
- <a href="../../examples/?step=threejs-3d-studio" target="_self">SHOWCASE 04 · Simple 3D Studio - Three.js (WebGL2 Zero-Unmount)</a>

---

## Where to Start

- [3-Minute Quick Start](/en/guide/quick-start) — Mount RedDokia in React, Vue 3, Svelte 5, or Vanilla TS
- [Theming, Tokens & i18n](/en/guide/theming-and-i18n) — Custom `themes` cascade and `en` / `ko` / `ja` localization
- [API Reference](/en/api/) — Complete TypeDoc specification
