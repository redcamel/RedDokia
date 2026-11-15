# Layout Recipes

Understand RedDokia's **Unified Zone Schema (`{ left, leftBottom, center, right, rightBottom, bottom }`)** in 1 minute and copy-paste the **4 most common production layouts** directly into your project.

**Related Live Examples**
- <a href="../../../examples/#step02-basic-split" target="_blank" rel="noopener">Horizontal & Vertical Splits (`#step02-basic-split`) ↗</a>
- <a href="../../../examples/#step03-nested-corner" target="_blank" rel="noopener">2×2 Grid & Center (+) Resize (`#step03-nested-corner`) ↗</a>
- <a href="../../../examples/#step04-constraints-fixed" target="_blank" rel="noopener">Fixed Width & Min/Max Constraints (`#step04-constraints-fixed`) ↗</a>
- <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">Center Stage Protection (`#step05-center-stage`) ↗</a>
- <a href="../../../examples/#step28-responsive-collapse" target="_blank" rel="noopener">Responsive Auto-Collapse (`#step28-responsive-collapse`) ↗</a>

---

## 1. Master the Unified Zone Schema in 3 Progressive Steps

With RedDokia's **`{ left, leftBottom, center, right, rightBottom, bottom }`** syntax, you never have to hand-craft verbose nested trees or memorize internal node IDs—yet you retain 100% control over constraints and inner splits.

### Step 1: Arrays of View IDs
The fastest way to declare left, right, bottom, and center workspace regions:

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],            // Top-left sidebar
  leftBottom: ['outline'],       // Bottom-left sidebar (optional)
  center: ['editor', 'preview'], // Protected central workspace
  right: ['inspector'],          // Top-right sidebar
  rightBottom: ['history'],      // Bottom-right sidebar (optional)
  bottom: ['terminal', 'logs'],  // Bottom console/tool panel
};
```

### Step 2: Zone Option Objects (`size`, `fixed`, `minSize`, `snap`)
When a zone needs a fixed width, min/max bounds, or headerless/locked chrome, pass an options object to that zone:

```ts
export const CONSTRAINED_LAYOUT: RedDokiaLayoutSchema = {
  left: {
    views: ['explorer', 'search'],
    size: 240,
    minSize: 180,
    maxSize: 400,
    fixed: true, // Preserves 240px width on window resize
    snap: true,  // Auto-collapses to 0px when dragged shut
  },
  center: ['editor'],
};
```

### Step 3: Nested `row` / `col` Splits Inside Any Zone
When you want to pre-split a zone (for example, side-by-side editors inside `center`), pass `{ type: 'row' | 'col', children: [...] }` directly to that zone:

```ts
export const SPLIT_CENTER_LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],
  center: {
    type: 'row',
    children: [['code-editor'], ['live-preview']],
  },
  bottom: ['terminal'],
};
```

---

## 2. Copy-Paste Production Layout Recipes

### Recipe 1: 2-Column Fixed Sidebar + Main Editor
The left explorer keeps a fixed `240px` width (`fixed: true`) when the browser window resizes, while `center` absorbs all remaining space.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const TWO_COLUMN_LAYOUT: RedDokiaLayoutSchema = {
  left: {
    views: ['explorer', 'search'],
    activeView: 'explorer',
    size: 240,
    minSize: 180,
    maxSize: 400,
    fixed: true, // Preserves 240px width on window resize
    snap: true,  // Auto-collapses when dragged past minSize
  },
  center: {
    views: ['welcome', 'code-editor'],
    activeView: 'code-editor',
  },
};
```

---

### Recipe 2: 3-Column 3D / Media Studio
Left scene hierarchy (`left`) + render graph (`leftBottom`), center 3D viewport (`center`), bottom timeline (`bottom`), and right property inspector (`right`).

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const STUDIO_3COL_LAYOUT: RedDokiaLayoutSchema = {
  left: {
    views: ['scene-tree', 'asset-browser'],
    size: 250,
    minSize: 180,
    snap: true,
  },
  leftBottom: ['render-graph'],
  center: {
    views: ['webgpu-viewport', 'shader-graph'],
    minSize: 360,
  },
  bottom: {
    views: ['timeline', 'console'],
    minSize: 140,
    snap: true,
  },
  right: {
    views: ['inspector', 'materials'],
    size: 280,
    minSize: 210,
    snap: true,
  },
};
```

---

### Recipe 3: 6-Zone Full IDE Workbench
Standard IDE layout with upper/lower left sidebars (`left`, `leftBottom`), central editor (`center`), bottom terminal (`bottom`), and upper/lower right sidebars (`right`, `rightBottom`).

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const FULL_IDE_LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer', 'git'],
  leftBottom: ['outline'],
  center: ['app-tsx', 'readme-md'],
  right: ['ai-assistant', 'inspector'],
  rightBottom: ['history'],
  bottom: ['terminal', 'problems', 'output'],
};
```

---

### Recipe 4: 2×2 Dashboard Grid (`<RedDokiaGrid />` + Center (+) Resize)
Omit `center` and declare `{ left, leftBottom, right, rightBottom }` to build a 2×2 quadrant dashboard in 4 lines. Dragging the center (+) intersection resizes **all 4 quadrants simultaneously**.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const DASHBOARD_2X2_LAYOUT: RedDokiaLayoutSchema = {
  left: ['cpu-metrics'],
  leftBottom: ['network-io'],
  right: ['memory-metrics'],
  rightBottom: ['live-logs'],
};
```

---

## 3. Zone & Group Options Cheat Sheet

| Property | Target | Description |
| :--- | :--- | :--- |
| `views` | Zone Object | Array of view IDs placed in this zone (e.g. `views: ['explorer', 'git']`) |
| `activeView` | Zone Object | Initially active tab ID (defaults to `views[0]`) |
| `size` (or `weight`) | Zone / Split | Initial pixel span or relative ratio weight among siblings (e.g. `240`, `500`) |
| `fixed: true` | Zone / Split | Locks pixel size on browser window resize so `center` absorbs flex changes |
| `minSize` / `maxSize` | Zone / Split | Min/max allowed size (`px`) along the split axis |
| `snap: true` | Zone / Split | Snaps closed to `0px` when dragged past `minSize` |
| `collapsed: true` | Zone / Split | Starts collapsed on initial mount |
| `showHeader: false` | Zone Object | Hides the 36px tab bar so content fills 100% height (<a href="../../../examples/#step08-headerless-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |
| `locked: true` | Zone Object | Prevents closing tabs, dragging tabs out, or dropping external tabs into this zone (<a href="../../../examples/#step08-headerless-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |

> [!TIP]
> All `controller` methods (`openView`, `splitGroup`, `swapGroups`, `setGroupOptions`, `floatGroup`, `popoutGroup`, `equalizeSplit`, etc.) accept semantic zone aliases (`'left'`, `'leftBottom'`, `'center'`, `'right'`, `'rightBottom'`, `'bottom'`, `'root'`) directly—no custom group IDs required.

---

## 4. Responsive Auto-Collapse (`responsiveCollapse`)

On narrower laptop or tablet viewports, RedDokia automatically folds tool sidebars in priority order (`right` → `left` → `bottom`) and restores them when the viewport widens again.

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
