# RedDokia Overview

**RedDokia** is a **Zero-Dependency, universal docking layout engine** built for professional web workbenches — including Web IDEs, 3D/WebGPU editors, financial trading terminals, and BI dashboards.

---

## Why RedDokia?

| Core Capability | Highlights |
| :--- | :--- |
| **4 Frameworks, 1 Identical Schema** | Official adapters for **Vanilla TypeScript, React 18/19, Vue 3, and Svelte 4/5**. Share the exact same `layoutSchema` and `viewsSchema` across runtimes. |
| **Zero-Unmount Keep-Alive** | Reparents persistent host DOM elements across splits, floating tear-offs, and OS multi-monitor pop-outs — keeping **WebGPU canvases, media streams, and form state 100% intact**. |
| **120fps Zero-Allocation Core** | TypedArray geometry solver, memoized store, and buffer-reusing drag engine eliminate per-frame GC spikes during resizing and dragging. |
| **All-in-One Workbench Shell** | Built-in 6-slot `EdgeBar`, `TopBar`, `StatusBar`, `groupActions`, tab context menus, 49 curated SVG icons, dark/light themes, and EN/KO i18n with zero runtime dependencies. |
| **Enterprise Strict CSP** | Supports static `reddokia/style.css` (`injectStyles: false`) and CSP `styleNonce` propagation (including pop-out windows). |

---

## Interactive Playground

- <a href="../../examples/#quickstart" target="_self">STEP 01 · Hello World</a>
- <a href="../../examples/#controller-and-dynamic-views" target="_self">STEP 14 · External Controller &amp; Dynamic Views</a>
- <a href="../../examples/#external-drag-and-drop" target="_self">STEP 15 · External Drag (<code>startExternalDrag</code>) &amp; OS File Drop (<code>onExternalNativeDrop</code>)</a>
- <a href="../../examples/#persistence" target="_self">STEP 17 · Auto-Save (<code>storageKey</code>) &amp; JSON Snapshots</a>

---

## Next Steps

- [3-Minute Quick Start](/en/guide/quick-start) — Mount RedDokia in React, Vue 3, Svelte 5, or Vanilla TS
- [API Reference](/en/api/) — Complete TypeDoc specification
