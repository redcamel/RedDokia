# Multi-Window & Persistence

> Live Examples: <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 15 · Floating &amp; Keep-Alive</a> · <a href="../../../examples/#popout-window" target="_self">STEP 16 · OS Pop-out Window</a> · <a href="../../../examples/#persistence" target="_self">STEP 18 · Persistence &amp; JSON Snapshots</a>

---

## 1. Tear-Off Floating Windows

- **Triggers**: `Alt + Tab Drag`, tab right-click → `Float`, or `controller.floatView(viewId)` / `controller.floatGroup(groupId)`
- **Capabilities**: 8-direction resize, multi-tab merging, Zero-Unmount state preservation
- **Narrow Viewport Auto-Clamping**: Automatically clamps floating window coordinates and dimensions inside the container when the viewport shrinks (e.g. mobile/tablet widths), ensuring title bars never get lost off-screen.

---

## 2. Multi-Monitor OS Browser Pop-outs (`popoutView` · `popoutGroup`)

```ts
controller.popoutView('preview');          // Detach a single view to an OS window
controller.popoutGroup('editor-grp');      // Detach an entire group to an OS window
controller.dockBackPopoutView('preview');  // Recall back into the main grid
```

- Automatically mirrors host stylesheets (and Strict CSP `styleNonce`) into child windows.
- Safely rolls back to the main grid if browser popup blockers return `null`, and cleans up all child windows automatically when the host tab closes.

---

## 3. Auto-Persistence (`storageKey`) & JSON Snapshots

```tsx
<RedDokia
  views={views}
  layout={layout}
  storageKey="my-app-workspace-v1"
/>
```

For backend database storage or layout sharing, use the versioned JSON snapshot API:

```ts
const json = controller.exportLayoutJson(); // Serialize full workspace state
const ok = controller.importLayoutJson(json); // Validate & restore
controller.resetLayout(); // Restore initial layoutSchema
```
