# Layout & Constraints

::: tip Live Examples
- <a href="../../../examples/#multi-tab-groups" target="_self">STEP 02 · Multi-Tab Groups</a>
- <a href="../../../examples/#row-and-col-splits" target="_self">STEP 03 · Nested Splits</a>
- <a href="../../../examples/#size-constraints" target="_self">STEP 04 · Size Constraints</a>
- <a href="../../../examples/#empty-contents" target="_self">STEP 05 · Empty Contents</a>
- <a href="../../../examples/#locked-and-headerless" target="_self">STEP 06 · Locked &amp; Headerless</a>
:::

## 1. Declarative Zone Layout Shorthand

Declare `left`, `contents`, `right`, `bottom`, `topBar`, and `statusBar` regions with `RedDokiaZoneLayoutSchema`.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: { logoText: 'RD', title: 'Studio' },
  statusBar: {},
  leftTopEdgeBar: {
    children: ['explorer'],
    size: 260,
    minSize: 180,
    maxSize: 420,
    snap: true,
  },
  contents: ['editor-1', 'editor-2'],
  bottomLeftEdgeBar: {
    children: ['console'],
    size: 150,
    minSize: 100,
  },
  rightTopEdgeBar: {
    children: ['inspector'],
    size: 280,
  },
};
```

## 2. Size Constraints (`RedDokiaNodeConstraints`)

Attach `constraints` to any group or split node to enforce min, max, or fixed bounds.

| Property | Type | Description |
| :--- | :--- | :--- |
| `minSize` / `maxSize` | `number` | Min/max pixels along the parent split axis |
| `minWidth` / `maxWidth` | `number` | Horizontal-axis min/max pixels |
| `minHeight` / `maxHeight` | `number` | Vertical-axis min/max pixels |
| `fixed` | `boolean` | Locks pixel size and prevents sash resizing |
| `snap` | `boolean` | Auto-collapses into the EdgeBar when dragged below minimum size |

::: tip Sash Double-Click Equalize
Double-clicking any split sash immediately equalizes its two adjacent panes to `50:50`.
:::

## 3. Protected Groups (`emptyContents` · `showHeader` · `locked`)

- **`emptyContents`**: Keeps the `contents` group mounted and shows a custom welcome view when all tabs close.
- **`showHeader: false`**: Hides the tab bar for chromeless viewports.
- **`locked: true`**: Blocks external tab drops, splits, and tab closing on the group.
