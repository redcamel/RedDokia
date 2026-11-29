# Tabs, Close Guard & External DnD

::: tip Live Examples
- <a href="../../../examples/?step=tab-states-and-bulk-close" target="_self">STEP 12 · Tab States &amp; Bulk Close</a>
- <a href="../../../examples/?step=close-guard" target="_self">STEP 13 · Async Close Guard</a>
- <a href="../../../examples/?step=native-file-drop" target="_self">STEP 19 · OS Local File Drop &amp; Preview (onExternalNativeDrop)</a>
- <a href="../../../examples/?step=external-drag-and-drop" target="_self">STEP 20 · External Palette Drag (startExternalDrag)</a>
:::

## 1. Tab States & Bulk Close

Update live tab metadata anytime with `controller.updateView(viewId, patch)`:

- **`pinned: true`**: Pins the tab to the left and protects it from bulk close (`controller.togglePinView(id)`)
- **`dirty: true`**: Displays the unsaved dot (`●`) indicator
- **`badge: '3'`**: Displays a live counter/status pill
- **4 Bulk Close Actions**: `closeOtherViews()`, `closeViewsToRight()`, `closeSavedViews()`, `closeAllViews()`

## 2. Async Close Guard (`onBeforeCloseView` & `viewSchema.onBeforeClose`)

Intercept tab closure globally with `onBeforeCloseView`, or override it per view with `viewSchema.onBeforeClose` (return `false` or `Promise<false>` to cancel):

```ts
// Global default guard
onBeforeCloseView: async (viewId, viewSchema) => {
  if (!viewSchema?.dirty) return true;
  return await openConfirmModal(`Discard unsaved changes in "${viewSchema.title}"?`);
};

// Per-view override (takes precedence over global onBeforeCloseView)
const views = [
  {
    id: 'view-guard',
    onBeforeClose: (_id, view) => window.confirm(`Close "${view?.title}"?`),
    component: EditorPanel,
  },
];
```

## 3. External DOM → Grid 5-Zone Drag (`controller.startExternalDrag`)

Start a 5-zone docking drag from any external DOM element on `pointerdown`. Views are created only on valid drop, leaving no state behind on `Escape`.

```ts
chip.addEventListener('pointerdown', (e) => {
  controller.startExternalDrag(e, {
    viewId: `widget-${Date.now()}`,
    templateId: 'widget-template',
    title: 'Telemetry Widget',
    params: { metric: 'fps' },
  });
});
```

## 4. OS File Explorer / HTML5 Native Drop (`onExternalNativeDrop`)

Drop OS files or HTML5 `draggable="true"` elements onto the grid with a 5-zone preview to dock new views automatically:

```tsx
<RedDokia
  views={views}
  layout={layout}
  onExternalNativeDrop={({ files }) =>
    files.map((file, idx) => ({
      viewId: `file-${Date.now()}-${idx}`,
      templateId: 'editor-template',
      title: file.name,
      params: { file },
    }))
  }
/>
```
