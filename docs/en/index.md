---
layout: home

hero:
  name: "RedDokia"
  text: "Modern Docking Layout Engine for Web Workspaces"
  tagline: "Stateful view portals, 120fps resizing, and multi-window docking for modern React workspaces."
  image:
    src: /logo-mark.svg
    alt: RedDokia
  actions:
    - theme: brand
      text: "API Reference (TypeDoc) →"
      link: /en/api/
    - theme: alt
      text: "Live Examples"
      link: ../../examples/
      target: _self

features:
  - title: "Protected Center Workspace & 5 Edge Slots"
    details: "Keep your main editor or 3D viewport anchored at all times while switching 5 peripheral tool slots between docked splits and slide-over drawers."
  - title: "Zero-Unmount View Portals"
    details: "Move WebGPU canvases, iframes, and terminals across splits, floating windows, drawers, and OS pop-outs without triggering React unmounts."
  - title: "120fps Resizing & Precision Constraints"
    details: "Zero-allocation geometry solving and direct DOM updates deliver smooth 120fps sash dragging with per-panel min/max and fixed-size constraints."
  - title: "Polished Docking UX & Scoped CSS"
    details: "Built-in 5-zone dock compass, preview and pinned tabs, layout Undo/Redo, and EN/KO localization—styled automatically with isolated CSS variables."
---

## Quick Start

```bash
# Install dependencies
npm install

# Start unified dev server (library + docs auto-build + live src/ watch)
npm run dev

# Build everything for production (dist/ + docs + dist-example/)
npm run build
```
