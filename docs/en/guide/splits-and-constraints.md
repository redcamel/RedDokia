# Splits & Constraints

Configure horizontal and vertical splits, size bounds, fixed-width sidebars, and persistent center workspaces using `RedDokiaLayoutSchema`.

---

## Row & Column Splits

Nest `type: 'row'` (left-to-right) and `type: 'col'` (top-to-bottom) containers in `defaultLayout`. Each child's `size` (or alias `weight`) defines its relative share among siblings.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const defaultLayout: RedDokiaLayoutSchema = {
  id: 'root',
  type: 'row',
  children: [
    { id: 'left', size: 25, views: ['explorer'] },
    {
      id: 'right-col',
      type: 'col',
      size: 75,
      children: [
        { id: 'editor-group', centerStage: true, size: 70, views: ['editor'] },
        { id: 'terminal-group', size: 30, views: ['terminal'] }
      ]
    }
  ]
};
```

- **Equalizing Panes**: Double-click any sash divider or call `controller.equalizeSplit(splitId)` to distribute sibling sizes evenly.
- **2D Corner (`+`) Resizing**: Where horizontal and vertical sashes cross, an intersection handle is created automatically so you can resize all four adjacent panes in a single diagonal drag.

---

## Size Bounds, Fixed Sidebars & Snap-to-Close

Attach pixel constraints to any split (`RedDokiaSplitSchema`), group (`RedDokiaGroupSchema`), or individual view (`RedDokiaViewSpec`).

| Property | Type | Behavior |
| :--- | :--- | :--- |
| `minWidth` / `maxWidth` | `number` | Minimum and maximum width in pixels regardless of split orientation |
| `minHeight` / `maxHeight` | `number` | Minimum and maximum height in pixels regardless of split orientation |
| `minSize` / `maxSize` | `number` | Minimum and maximum size in pixels along the parent split axis |
| `fixed` | `boolean` | Keeps the node at a constant pixel size during window resizes and disables sash dragging |
| `snap` | `boolean` | Collapses the panel automatically when dragged past half of its minimum size |

```ts
{
  id: 'tool-sidebar',
  size: 240,
  minWidth: 180,
  maxWidth: 420,
  fixed: true, // Holds 240px width when the browser window resizes
  snap: true,
  views: ['outline']
}
```

---

## Persistent Center Workspace (`centerStage`)

Standard tab groups are removed from the tree when their last tab closes. Add `centerStage: true` to your primary document or canvas group so it stays in place even when empty and renders `renderEmptyCenter`.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={{
    type: 'row',
    children: [
      { views: ['sidebar-a', 'sidebar-b'], size: 260 }, // Removed when empty
      { centerStage: true, views: ['doc-1'], size: 740 } // Preserved when empty
    ]
  }}
  renderEmptyCenter={({ controller }) => (
    <div style={{ padding: 24 }}>
      <p>No open documents.</p>
      <button onClick={() => controller.openView('doc-1')}>
        Open Document
      </button>
    </div>
  )}
/>
```

---

## Headerless & Locked Groups

- **`showHeader: false`**: Hides the tab bar so the active view fills `100%` of the group height—useful for toolbars or full-bleed canvases.
- **`locked: true`**: Prevents external tabs from dropping into the group and disables closing or detaching its tabs.
- Call `controller.setGroupOptions(groupId, { showHeader, locked })` to update either flag at runtime.

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step03-nested-corner" target="_blank" rel="noopener">Step 03 · 2×2 Grid & 2D Corner Resize ↗</a>
  - <a href="../../../examples/#step04-constraints-fixed" target="_blank" rel="noopener">Step 04 · Constraints, Fixed Sidebar & Snap ↗</a>
  - <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">Step 05 · CenterStage & Custom Empty View ↗</a>
  - <a href="../../../examples/#step08-headerless-locked" target="_blank" rel="noopener">Step 08 · Headerless & Locked Groups ↗</a>
- **API Reference**: [`RedDokiaGroupSchema`](../api/interfaces/RedDokiaGroupSchema) · [`RedDokiaSplitSchema`](../api/interfaces/RedDokiaSplitSchema)
