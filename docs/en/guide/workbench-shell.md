# Workbench Shell & Commands

Customize the top bar, status bar, group headers, and tab context menus, and register Command Palette actions (`Ctrl/Cmd + K`) and switchable layout presets.

---

## Top Bar, Side Rails & Status Bar

`<RedDokiaWorkbench />` renders the top menu bar, left/right side rails, and bottom status bar by default. Toggle each bar individually or inject custom UI on the right side of the top and bottom bars.

```tsx
<RedDokiaWorkbench
  title="Shader Studio"
  logoText="SS"
  showTopBar={true}
  showLeftEdgeBar={true}
  showRightEdgeBar={true}
  showStatusBar={true}
  views={views}
  defaultLayout={defaultLayout}
  renderTopBarRight={({ controller }) => (
    <button onClick={() => controller.openCommandPalette()}>
      Search Commands
    </button>
  )}
  renderStatusBarRight={() => <span>WebGPU Ready · 60 FPS</span>}
/>
```

---

## Customizing Tabs, Group Headers & Context Menus

Wrap default tabs with domain status indicators, add per-group toolbar buttons, or append custom items to the tab right-click menu.

| Prop | Purpose |
| :--- | :--- |
| `renderTab` | Customizes individual tab elements. Wrap the provided `defaultTab` node or return a custom element. |
| `renderGroupHeaderActions` | Renders custom buttons (such as `+ New Tab`) on the right side of each group's tab bar. |
| `showGroupHeaderActions` | Controls whether built-in split, float, and maximize buttons stay visible in group headers (`false` by default; split/float remain accessible via drag and right-click). |
| `getTabContextMenuItems` | Appends custom actions (`RedDokiaTabContextMenuItem[]`) to a tab's right-click context menu. |
| `onDuplicateView` | Factory invoked when splitting a single-tab group so you can spawn a cloned view instance in the new pane. |

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  renderGroupHeaderActions={({ group, controller }) =>
    group.isCenterRootGroup ? (
      <button onClick={() => controller.openView(`doc-${Date.now()}`, { templateId: 'doc' })}>
        + New Document
      </button>
    ) : null
  }
  getTabContextMenuItems={({ viewId, controller }) => [
    {
      id: 'copy-id',
      label: `Copy View ID (${viewId})`,
      dividerBefore: true,
      action: () => navigator.clipboard?.writeText(viewId)
    },
    {
      id: 'force-close',
      label: 'Close Tab',
      danger: true,
      action: () => controller.closeView(viewId)
    }
  ]}
/>
```

---

## Command Palette (`commands`) & Layout Presets (`presets`)

Pass `commands` and `presets` arrays to expose custom application actions and one-click workspace layouts inside both the `Ctrl/Cmd + K` Command Palette and the top `Layout` menu.

```tsx
import type { RedDokiaCommandItem, RedDokiaLayoutPreset } from 'reddokia';

const commands: RedDokiaCommandItem[] = [
  {
    id: 'build-project',
    category: 'Build',
    label: 'Compile Shaders',
    shortcut: 'Ctrl+Shift+B',
    icon: 'Play',
    action: () => console.log('Compiling...')
  }
];

const presets: RedDokiaLayoutPreset[] = [
  {
    id: 'coding',
    label: 'Coding Focus',
    description: 'Two-column explorer and editor layout',
    layout: {
      type: 'row',
      children: [
        { edgeSlot: 'left-top', size: 220, views: ['explorer'] },
        { centerStage: true, size: 780, views: ['editor'] }
      ]
    }
  },
  {
    id: 'debug',
    label: 'Debug Layout',
    createLayout: () => ({
      type: 'col',
      children: [
        { centerStage: true, size: 65, views: ['editor'] },
        { edgeSlot: 'bottom', size: 35, views: ['terminal'] }
      ]
    })
  }
];
```

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step09-shell-chrome" target="_blank" rel="noopener">Step 09 · Workbench Shell & Custom Bar Slots ↗</a>
  - <a href="../../../examples/#step10-command-presets" target="_blank" rel="noopener">Step 10 · Command Palette & Layout Presets ↗</a>
  - <a href="../../../examples/#step18-custom-tab" target="_blank" rel="noopener">Step 18 · Custom Tab Renderer (`renderTab`) ↗</a>
  - <a href="../../../examples/#step19-header-context-menu" target="_blank" rel="noopener">Step 19 · Group Header Actions & Context Menus ↗</a>
- **API Reference**: [`RedDokiaCommandItem`](../api/interfaces/RedDokiaCommandItem) · [`RedDokiaLayoutPreset`](../api/interfaces/RedDokiaLayoutPreset) · [`RedDokiaTabRenderProps`](../api/interfaces/RedDokiaTabRenderProps)
