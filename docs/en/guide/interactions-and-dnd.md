# Tabs, Close Guard & External DnD

::: tip Live Examples
- <a href="../../../examples/#tab-states-and-bulk-close" target="_self">STEP 12 · Tab States &amp; Bulk Close</a>
- <a href="../../../examples/#close-guard" target="_self">STEP 13 · Async Close Guard</a>
- <a href="../../../examples/#native-file-drop" target="_self">STEP 19 · OS Local File Drop &amp; Preview (onExternalNativeDrop)</a>
- <a href="../../../examples/#external-drag-and-drop" target="_self">STEP 20 · External Palette Drag (startExternalDrag)</a>
:::

---

## 1. Tab States & Bulk Close

Update live tab metadata anytime with `controller.updateView(viewId, patch)`:

- **`pinned: true`**: Pins the tab to the left and protects it from bulk close (`controller.togglePinView(id)`)
- **`dirty: true`**: Displays the unsaved dot (`●`) indicator
- **`badge: '3'`**: Displays a live counter/status pill
- **4 Bulk Close Actions**: `closeOtherViews()`, `closeViewsToRight()`, `closeSavedViews()`, `closeAllViews()`

---

## 2. Async Close Guard (`onBeforeCloseView`)

Intercept closing unsaved (`dirty: true`) tabs with a Promise-returning confirmation modal:

```ts
onBeforeCloseView: async (viewId, viewSchema) => {
  if (!viewSchema?.dirty) return true;
  return await openConfirmModal(`Discard unsaved changes in "${viewSchema.title}"?`);
}
```

---

## 3. External DOM → Grid 5-Zone Drag (`controller.startExternalDrag`)

Start a native 5-direction docking session directly from any external host DOM element (widget palette, file tree, toolbar chip) on `pointerdown`. Views are only materialized on a valid drop — zero state garbage if cancelled via `Escape`.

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

---

## 4. OS File Explorer / HTML5 Native Drop (`onExternalNativeDrop`)

Drop files from Windows Explorer / macOS Finder or HTML5 `draggable="true"` elements directly onto the grid with live 5-zone preview overlays and automatic docking:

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
