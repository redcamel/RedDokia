---
layout: home

hero:
  name: "RedDokia"
  text: "Modern Docking Layout Engine for Web Workspaces"
  tagline: "Protected CenterStage · IntelliJ 4-Corner EdgeBar · 120fps Direct-DOM · Zero-Unmount View Layer"
  actions:
    - theme: brand
      text: "Getting Started →"
      link: /en/03_GETTING_STARTED_AND_API_GUIDE
    - theme: alt
      text: "Core Architecture"
      link: /en/02_CORE_ENGINE_ARCHITECTURE_SPEC
    - theme: alt
      text: "API Reference (TypeDoc)"
      link: /en/api/

features:
  - title: "Protected CenterStage & 5-Zone EdgeBar"
    details: "Your main editor or 3D viewport never collapses. Instantly switch all 5 Edge slots (L-TOP, L-BTM, R-TOP, R-BTM, Bottom) between Grid Push and Slide-Over Drawer modes."
  - title: "Zero-Unmount Flattened View Layer"
    details: "Preserve heavy stateful views—WebGPU 3D viewports, iframes, and Xterm.js terminals—with zero React unmounts across splits, docking, floating windows, drawers, and OS pop-outs."
  - title: "120fps Direct-DOM & Axis-Aware Constraints"
    details: "Static TypedArray scratch buffers and per-view/group minWidth, maxWidth, minHeight, and maxHeight constraint solvers guarantee GC-free 120fps Sash resizing."
  - title: "Tactile UX & Zero-Config Scoped CSS"
    details: "Ships with a 5-Zone Dock Compass, Alt tear-off, Escape drag cancel, MRU tab focus, bulk tab close, 30-step layout Undo/Redo, and built-in EN/KO locales—with auto-injected CSS."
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
