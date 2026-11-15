# Custom Slots, Tabs & Menus

Customize RedDokia's **5 UI Extension Slots** (`renderEmptyCenter`, `renderTopBarRight`, `renderStatusBarRight`, `renderGroupHeaderActions`, `renderTab`), **Right-Click Context Menus**, **Command Palette (`Ctrl/Cmd+K`)**, and **57 Built-in Vector Icons** using your framework's native syntax.

**Related Live Examples**
- <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">Empty Center Slot (`#step05-center-stage`) ↗</a>
- <a href="../../../examples/#step09-shell-chrome" target="_blank" rel="noopener">Top & Status Bar Slots (`#step09-shell-chrome`) ↗</a>
- <a href="../../../examples/#step10-command-and-presets" target="_blank" rel="noopener">Command Palette & Presets (`#step10-command-and-presets`) ↗</a>
- <a href="../../../examples/#step18-custom-tab" target="_blank" rel="noopener">Custom Tabs (`#step18-custom-tab`) ↗</a>
- <a href="../../../examples/#step19-header-context-menu" target="_blank" rel="noopener">Group Header Actions & Context Menu (`#step19-header-context-menu`) ↗</a>

---

## 1. The 5 Custom UI Slots at a Glance

RedDokia uses the **exact same `render*` option names** across all frameworks, and also supports idiomatic Scoped Slots (`<template #...>`) in Vue 3.

| Slot Location | React / Svelte / Vanilla Option | Vue 3 `<template>` Slot | Common Use Cases |
| :--- | :--- | :--- | :--- |
| **Empty Center Stage** | `renderEmptyCenter` | `#empty-center` | Welcome screen & shortcut hints when all center tabs are closed |
| **Top Bar Right** | `renderTopBarRight` | `#top-bar-right` | Run Build button, user profile, connection status badge |
| **Status Bar Right** | `renderStatusBarRight` | `#status-bar-right` | FPS counter, Git branch name, encoding / resolution readout |
| **Group Header Actions** | `renderGroupHeaderActions` | `#group-header-actions` | Custom Refresh / Run buttons on the right side of a group's tab bar |
| **Individual Tab** | `renderTab` | `#tab` | Custom language badges, status dots, or rich tooltips on tabs |

---

## 2. Multi-Framework Custom Slot Examples

::: code-group

```tsx [React (JSX Callbacks)]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  renderTopBarRight={({ controller }) => (
    <button onClick={() => controller.openCommandPalette()}>
      Run Build
    </button>
  )}
  renderStatusBarRight={() => <span>60 FPS · WebGPU Ready</span>}
  renderEmptyCenter={({ controller }) => (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h3>No Open Editors</h3>
      <button onClick={() => controller.openView('editor')}>
        Reopen Editor
      </button>
    </div>
  )}
  renderGroupHeaderActions={({ group, controller }) => (
    <button onClick={() => controller.toggleMaximizeGroup(group.id)}>
      Max
    </button>
  )}
/>
```

```vue [Vue 3 (Scoped Slots)]
<template>
  <RedDokia :defaultLayout="LAYOUT" :views="VIEWS">
    <template #top-bar-right="{ controller }">
      <button @click="controller.openCommandPalette()">Run Build</button>
    </template>

    <template #status-bar-right>
      <span>60 FPS · WebGPU Ready</span>
    </template>

    <template #empty-center="{ controller }">
      <div style="padding: 24px; text-align: center">
        <h3>No Open Editors</h3>
        <button @click="controller.openView('editor')">
          Reopen Editor
        </button>
      </div>
    </template>

    <template #group-header-actions="{ group, controller }">
      <button @click="controller.toggleMaximizeGroup(group.id)">
        Max
      </button>
    </template>
  </RedDokia>
</template>
```

```svelte [Svelte 5 ({#snippet} or render*)]
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { LAYOUT } from './layoutSchema';
  import { VIEWS } from './viewsSchema';
</script>

<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  renderTopBarRight={(container, controller) => {
    container.innerHTML = `<button>Run Build</button>`;
    container.querySelector('button')?.addEventListener('click', () => {
      controller.openCommandPalette();
    });
  }}
  renderStatusBarRight={(container) => {
    container.textContent = '60 FPS · WebGPU Ready';
  }}
  renderEmptyCenter={(container, controller) => {
    container.innerHTML = `
      <div style="padding:24px;text-align:center">
        <h3>No Open Editors</h3>
        <button id="reopen-btn">Reopen Editor</button>
      </div>
    `;
    container
      .querySelector('#reopen-btn')
      ?.addEventListener('click', () => controller.openView('editor'));
  }}
/>
```

```ts [Vanilla TS (render*)]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  renderTopBarRight: (slotEl, controller) => {
    const btn = document.createElement('button');
    btn.textContent = 'Run Build';
    btn.onclick = () => controller.openCommandPalette();
    slotEl.appendChild(btn);
  },
  renderStatusBarRight: (slotEl) => {
    slotEl.textContent = '60 FPS · WebGPU Ready';
  },
  renderEmptyCenter: (slotEl, controller) => {
    slotEl.innerHTML = `
      <div style="padding:24px;text-align:center">
        <h3>No Open Editors</h3>
        <button id="reopen-btn">Reopen Editor</button>
      </div>
    `;
    slotEl
      .querySelector('#reopen-btn')
      ?.addEventListener('click', () => controller.openView('editor'));
  },
  renderGroupHeaderActions: (slotEl, { group, controller }) => {
    const btn = document.createElement('button');
    btn.textContent = 'Max';
    btn.onclick = () => controller.toggleMaximizeGroup(group.id);
    slotEl.appendChild(btn);
  },
});
```

:::

---

## 3. Extending the Tab Context Menu (`getTabContextMenuItems`)

Append custom application actions to the built-in right-click tab context menu (Split Right/Down, Pin, Rename, Float, Pop-out, Close):

```ts
getTabContextMenuItems: ({ viewId, groupId, viewSpec, controller }) => [
  {
    id: 'copy-view-id',
    label: `Copy ID (${viewId})`,
    icon: 'Copy',
    dividerBefore: true,
    action: () => navigator.clipboard?.writeText(viewId),
  },
  {
    id: 'float-this-tab',
    label: 'Detach to Floating Window',
    icon: 'ExternalLink',
    action: () => controller.floatView(viewId),
  },
]
```

---

## 4. Registering Custom Command Palette Actions (`commands`)

Pressing `Ctrl+K` (`Cmd+K` on macOS) or clicking the top search bar opens the Command Palette. Pass a `commands` array to make custom application actions searchable alongside built-in workspace commands:

```ts
commands: [
  {
    id: 'cmd-compile-shader',
    category: 'Build',
    label: 'Compile Active WGSL Shader',
    icon: 'Sparkles',
    shortcut: 'F5',
    run: (controller) => {
      controller.openView('console');
    },
  },
]
```

---

## 5. 57 Built-in Vector Icons & Custom Icons

RedDokia ships with **57 built-in SVG icons** (`REDDOKIA_VIEW_ICON_NAMES`) ready to use with zero external icon dependencies:
- Popular icon names: `'FolderTree'`, `'Code2'`, `'FileCode'`, `'Terminal'`, `'Sliders'`, `'Box'`, `'Layers'`, `'Sparkles'`, `'Cpu'`, `'Activity'`, `'Database'`, `'Search'`, `'GitBranch'`, `'Play'`, `'Settings'`, `'Compass'`, `'Eye'`
- Inspect or autocomplete the full list via `import { REDDOKIA_VIEW_ICON_NAMES } from 'reddokia'`.
- You can also pass React components (`lucide-react` `icon: Sparkles` or `icon: <MySvg />`) or DOM factory functions (`icon: (className) => svgElement`) in Vanilla/Vue/Svelte.
