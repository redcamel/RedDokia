# Views & Tabs

Register panel components and manage preview tabs, pinned tabs, unsaved indicators, close guards, and dynamic runtime views.

---

## Registering Views & Render Props

Define each view with `RedDokiaViewSchema` using `component` (recommended) or `render`. Every rendered view receives its pixel dimensions (`width`, `height`), visibility (`isActive`), custom `params`, and the imperative `controller`.

```tsx
import type React from 'react';
import type { RedDokiaViewRenderProps, RedDokiaViewSchema } from 'reddokia';

interface ShaderParams {
  entryPoint: string;
}

const ShaderEditor: React.FC<RedDokiaViewRenderProps<ShaderParams>> = ({
  viewId,
  params,
  width,
  height,
  controller
}) => (
  <div style={{ padding: 16 }}>
    <div>Entry: {params?.entryPoint} ({Math.round(width)}×{Math.round(height)})</div>
    <button onClick={() => controller.setViewDirty(viewId, true)}>
      Mark Unsaved
    </button>
  </div>
);

export const views: RedDokiaViewSchema<ShaderParams>[] = [
  {
    id: 'pbr-shader',
    title: 'PBR.wgsl',
    icon: 'Code2',
    params: { entryPoint: 'fs_main' },
    component: ShaderEditor
  }
];
```

### Lazy Mount (Default) vs `eagerMount`
- By default, a view mounts **the first time its tab becomes active** and stays mounted across subsequent tab switches, splits, or window moves.
- Set `eagerMount: true` on views that need to run immediately in the background on initial load (such as live log listeners).

---

## Tab Lifecycle States

Configure tab behavior declaratively on the view schema or update it at runtime through `RedDokiaController`.

| Feature | Schema Property | Controller Method | Behavior |
| :--- | :--- | :--- | :--- |
| **Preview Tab** | `preview: true` | `openView(id, { preview: true })`<br>`promotePreviewView(id)` | Reuses the group's transient preview slot while browsing files so tabs do not pile up. Double-clicking keeps the tab open permanently. |
| **Pinned Tab** | `pinned: true` | `togglePinView(id)` | Isolates the tab at the left edge of the tab bar and protects it from bulk close actions. |
| **Unsaved Dot (`●`)** | `dirty: true` | `setViewDirty(id, boolean)` | Displays an unsaved indicator on the tab and preserves it during `closeSavedViews`. |
| **Badge** | `badge: 3` | `updateView(id, { badge: '99+' })` | Shows a count or short status pill on both the tab and its edge-rail icon. |
| **Inline Rename** | `renamable: true` | `renameView(id, newTitle)` | Enables inline title editing via `F2`, double-click, or context menu and fires `onRenameView`. |
| **Non-Closable** | `closable: false` | `updateView(id, { closable: false })` | Hides the `×` close button and blocks `Delete` key closing. |

---

## Async Close Guard (`onBeforeCloseView`)

Prompt users before closing unsaved tabs by returning `boolean` or `Promise<boolean>` from `onBeforeCloseView`. Returning `false` cancels the close action.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  onBeforeCloseView={async (viewId, spec) => {
    if (!spec?.dirty) return true;
    return window.confirm(`Discard unsaved changes in "${spec.title}"?`);
  }}
/>
```

---

## Opening Dynamic Views at Runtime

To open multiple file tabs or entity inspectors that share the same UI component, register one template view and pass `templateId` with per-instance `params` to `controller.openView`:

```ts
controller.openView(`shader-${fileId}`, {
  templateId: 'shader-template',
  title: `${fileName}.wgsl`,
  targetGroupId: 'editor-stage',
  preview: true,
  params: { fileId, sourceCode }
});
```

To register an entirely new component definition on the fly, call `controller.registerView(newSpec, { open: true })`.

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step12-preview-tab" target="_blank" rel="noopener">Step 12 · Preview Tab Replacement & Promotion ↗</a>
  - <a href="../../../examples/#step16-close-guard" target="_blank" rel="noopener">Step 16 · Async Close Guard Modal ↗</a>
  - <a href="../../../examples/#step21-dynamic-views" target="_blank" rel="noopener">Step 21 · Dynamic Runtime Views (`templateId` & `params`) ↗</a>
- **API Reference**: [`RedDokiaViewSpec`](../api/interfaces/RedDokiaViewSpec) · [`RedDokiaOpenViewOptions`](../api/interfaces/RedDokiaOpenViewOptions) · [`RedDokiaViewRenderProps`](../api/interfaces/RedDokiaViewRenderProps)
