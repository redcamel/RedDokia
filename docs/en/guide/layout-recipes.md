# Layout Recipes

Understand RedDokia's layout model in 1 minute and copy-paste the **4 most common production layout schemas** directly into your project.

**Related Live Examples**
- <a href="../../../examples/#step03-splits-and-ratios" target="_blank" rel="noopener">Multi-Axis Splits (`#step03-splits-and-ratios`) ↗</a>
- <a href="../../../examples/#step04-fixed-and-minmax" target="_blank" rel="noopener">Fixed Width & Min/Max Constraints (`#step04-fixed-and-minmax`) ↗</a>
- <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">Center Stage Protection (`#step05-center-stage`) ↗</a>
- <a href="../../../examples/#step28-responsive-collapse" target="_blank" rel="noopener">Responsive Auto-Collapse (`#step28-responsive-collapse`) ↗</a>

---

## 1. Two Ways to Declare Layouts in 1 Minute

RedDokia's `defaultLayout` accepts both the **Flat Zone Map Shorthand (`RedDokiaZoneLayoutShorthand`)** and the **Explicit Split Tree (`RedDokiaSplitSchema`)**.

### Method A: Flat Zone Map Shorthand (`RedDokiaZoneLayoutShorthand`)
The fastest way to declare left, right, bottom, and center workspace regions:

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],            // Top-left sidebar (edgeSlot: 'left-top')
  leftBottom: ['outline'],       // Bottom-left sidebar (edgeSlot: 'left-bottom', optional)
  center: ['editor', 'preview'], // Central document workspace (centerStage: true)
  right: ['inspector'],          // Top-right sidebar (edgeSlot: 'right-top')
  rightBottom: ['history'],      // Bottom-right sidebar (edgeSlot: 'right-bottom', optional)
  bottom: ['terminal', 'logs'],  // Bottom tool panel (edgeSlot: 'bottom')
};
```

### Method B: Explicit Nested Split Tree (`RedDokiaSplitSchema`)
Use this when you need fine-grained control over initial ratios (`size`), fixed pixel widths (`fixed: true`), min/max bounds (`minSize`, `maxSize`), or multi-editor splits. A split tree consists of only two node types:
- **Split Container**: `type: 'row'` (left-to-right horizontal layout) or `type: 'col'` (top-to-bottom vertical layout)
- **Tab Group**: A leaf node with `views: ['view-id']`

---

## 2. Copy-Paste Production Layout Recipes

### Recipe 1: 2-Column Fixed Sidebar + Main Editor
The left explorer keeps a fixed `240px` width (`fixed: true`) when the browser window resizes, while the right editor (`centerStage: true`) absorbs all remaining space.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const TWO_COLUMN_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'sidebar-left',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 240,
      minSize: 180,
      maxSize: 400,
      fixed: true, // Preserves 240px width on window resize
      snap: true,  // Auto-collapses when dragged past minSize
      views: ['explorer', 'search'],
      activeView: 'explorer',
    },
    {
      id: 'editor-main',
      role: 'document',
      centerStage: true, // Preserves empty center area even when all tabs are closed
      size: 960,
      views: ['welcome', 'code-editor'],
      activeView: 'code-editor',
    },
  ],
};
```

---

### Recipe 2: 3-Column 3D / Media Studio
Left scene hierarchy tree, center 3D viewport (top) + timeline (bottom), and right property inspector.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const STUDIO_3COL_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-hierarchy',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 240,
      minSize: 180,
      views: ['scene-tree', 'asset-browser'],
    },
    {
      type: 'col',
      id: 'split-center',
      centerStage: true,
      size: 720,
      children: [
        {
          id: 'group-viewport',
          role: 'document',
          centerStage: true,
          size: 720,
          views: ['webgpu-viewport', 'shader-graph'],
        },
        {
          id: 'group-timeline',
          role: 'tool',
          edgeSlot: 'bottom',
          size: 280,
          minSize: 140,
          views: ['timeline', 'console'],
        },
      ],
    },
    {
      id: 'group-inspector',
      role: 'tool',
      edgeSlot: 'right-top',
      size: 280,
      minSize: 220,
      views: ['inspector', 'materials'],
    },
  ],
};
```

---

### Recipe 3: 5-Slot Full IDE Workbench
Standard IDE layout with upper/lower left sidebars (`left-top`, `left-bottom`), central editor, bottom terminal (`bottom`), and right AI assistant (`right-top`).

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const FULL_IDE_LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer', 'git'],
  leftBottom: ['outline'],
  center: ['app-tsx', 'readme-md'],
  right: ['ai-assistant', 'inspector'],
  bottom: ['terminal', 'problems', 'output'],
};
```

---

### Recipe 4: 2×2 Dashboard Grid (`<RedDokiaGrid />` + 2D Corner Resize)
Build a 4-quadrant monitoring dashboard using the pure split grid (`<RedDokiaGrid />`) without outer shell bars. Dragging the center intersection resizes **all 4 quadrants simultaneously in 2D**.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const DASHBOARD_2X2_LAYOUT: RedDokiaLayoutSchema = {
  type: 'col',
  children: [
    {
      type: 'row',
      size: 500,
      children: [
        { id: 'quad-tl', size: 500, views: ['cpu-metrics'] },
        { id: 'quad-tr', size: 500, views: ['memory-metrics'] },
      ],
    },
    {
      type: 'row',
      size: 500,
      children: [
        { id: 'quad-bl', size: 500, views: ['network-io'] },
        { id: 'quad-br', size: 500, views: ['live-logs'] },
      ],
    },
  ],
};
```

---

## 3. Group & Constraint Options Cheat Sheet

| Property | Target | Description |
| :--- | :--- | :--- |
| `size` (or `weight`) | Split / Group | Relative ratio weight among siblings or initial pixel size (e.g. `240`, `760`) |
| `fixed: true` | Split / Group | Locks pixel size on browser window resize so the center stage absorbs flex changes |
| `minSize` / `maxSize` | Split / Group | Min/max allowed size (`px`) along the parent split axis |
| `minWidth` / `maxWidth` | Group / ViewSpec | Guaranteed min/max horizontal width (`px`) regardless of split direction |
| `minHeight` / `maxHeight` | Group / ViewSpec | Guaranteed min/max vertical height (`px`) regardless of split direction |
| `snap: true` | Split / Group | Snaps closed to `0px` when dragged past `minSize` |
| `centerStage: true` | Split / Group | Keeps the group alive (rendering `renderEmptyCenter`) even when its last tab is closed |
| `showHeader: false` | Group | Hides the tab bar so content fills 100% of the pane (<a href="../../../examples/#step08-headerless-and-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |
| `locked: true` | Group | Prevents closing tabs, dragging tabs out, or dropping external tabs into this group (<a href="../../../examples/#step08-headerless-and-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |

---

## 4. Responsive Auto-Collapse (`responsiveCollapse`)

On narrower laptop or tablet viewports, RedDokia can automatically collapse tool sidebars in priority order (right → left → bottom) and restore them when the viewport widens again.

::: code-group

```tsx [React]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  responsiveCollapse={{
    enabled: true,
    rightCollapseWidth: 1100, // Auto-collapse right sidebar below 1100px
    leftCollapseWidth: 860,   // Auto-collapse left sidebar below 860px
    bottomCollapseHeight: 560 // Auto-collapse bottom panel below 560px height
  }}
/>
```

```vue [Vue 3]
<RedDokia
  :defaultLayout="LAYOUT"
  :views="VIEWS"
  :responsiveCollapse="{
    enabled: true,
    rightCollapseWidth: 1100,
    leftCollapseWidth: 860,
    bottomCollapseHeight: 560,
  }"
/>
```

```svelte [Svelte 5]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  responsiveCollapse={{
    enabled: true,
    rightCollapseWidth: 1100,
    leftCollapseWidth: 860,
    bottomCollapseHeight: 560,
  }}
/>
```

```ts [Vanilla TS]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  responsiveCollapse: {
    enabled: true,
    rightCollapseWidth: 1100,
    leftCollapseWidth: 860,
    bottomCollapseHeight: 560,
  },
});
```

:::
