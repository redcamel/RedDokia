# 1. Web IDE Layout Concepts

`RedDokia` (`reddokia`) is a next-generation web workbench and docking layout framework that combines the best design ergonomics of JetBrains WebStorm (New UI Islands) and VS Code.

---

## 1.1 Protected CenterStage Invariant

Conventional recursive split-grid libraries suffer from a critical UX flaw: closing every editor tab or dragging a sidebar sash all the way across can collapse and destroy the primary workspace.

`RedDokia` enforces workspace invariants directly at the layout tree schema level:

- **`isCenterStage: true` (`SplitNode`)**: A protected container wrapping the primary document or viewport area.
- **`isCenterRootGroup: true` (`GroupNode`)**: Never pruned from the layout tree even when all document tabs (`views`) are closed, preserving a customizable empty-stage placeholder (`renderEmptyCenter`).
- **Snap-to-Close Protection**: Dragging an adjacent tool-window sash aggressively toward the center always respects the `minSize` floor of the CenterStage first.

---

## 1.2 IntelliJ 4-Corner + Bottom EdgeBar System

Going beyond a basic 3-panel left/right/bottom layout, `RedDokia` implements JetBrains-style **4-Corner Split Tool Windows** plus a dedicated bottom rail.

| EdgeSlot ID | Position | Typical Tool Panels |
| :--- | :--- | :--- |
| `'left-top'` | Top-left rail | File Explorer, Source Control (Git SCM), Scene Hierarchy |
| `'left-bottom'` | Bottom-left rail | AST Structure Outline, Layer Tree |
| `'right-top'` | Top-right rail | AI Assistant, Entity / Material Inspector |
| `'right-bottom'` | Bottom-right rail | Live Layout JSON Inspector, Response Viewer |
| `'bottom'` | Bottom bar | Integrated Terminal (`xterm.js`), Asset Browser, Render Console |

- Drag any tab onto a left, right, or bottom EdgeBar slot to convert it into a docked tool window on the fly.
- During active tab drags, dashed drop-slot guides automatically highlight left/right EdgeBar buckets (`.rd-edgebar__bucket--droppable`) and the StatusBar `Bottom` button (`.rd-statusbar__bottom-btn--droppable`), while hiding redundant bucket dividers (`.rd-edgebar__sep`) whenever one corner bucket is empty.
- Every Edge slot switches seamlessly between **Grid Push** (pinned split) and **Slide-Over Drawer** (overlay) modes. Slide-Over Drawers retain a distinct Teal semantic border (`--rd-accent-teal`) and active tab accent, while isolating background chrome (`z-28`) and headers/resize handles (`z-30+`) from view content (`z-29`).
- Left/right EdgeBar rail buttons and the StatusBar `Bottom` toggle display Teal indicators and corner dots (`.rd-edgebar__drawer-dot`, `.rd-statusbar__drawer-dot`) when in Slide-Over Drawer mode, and consistently render per-view `badge` counts, `dirty` dots, and `aria-label`/`aria-expanded`/`aria-pressed` accessibility attributes.

---

## 1.3 5-Zone Drag-and-Drop Split Docking

Dragging a tab over any group detects five spatial `DockZone` targets in real time based on pointer coordinates:

- **`'center'` (inner 50% area)**: Merges the dragged tab into the target group's tab bar.
- **`'left'` / `'right'` (outer 25% horizontal edges)**: Splits the target group horizontally into two side-by-side groups.
- **`'top'` / `'bottom'` (outer 25% vertical edges)**: Splits the target group vertically into two stacked groups.
