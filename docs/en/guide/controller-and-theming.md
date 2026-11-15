# Controller, Persistence & Theming

Learn how to control the workbench programmatically via **`RedDokiaController`**, automatically persist layouts with **`storageKey` & JSON snapshots**, and customize **theme tokens, presets, localization, and keyboard shortcuts**.

**Related Live Examples**
- <a href="../../../examples/#step20-controller-api" target="_blank" rel="noopener">External Controller API (`#step20-controller-api`) ↗</a>
- <a href="../../../examples/#step25-storage-persistence" target="_blank" rel="noopener">localStorage Auto-Save (`#step25-storage-persistence`) ↗</a>
- <a href="../../../examples/#step26-json-snapshot" target="_blank" rel="noopener">JSON Snapshot Serialization (`#step26-json-snapshot`) ↗</a>
- <a href="../../../examples/#step27-layout-history" target="_blank" rel="noopener">Undo/Redo Time Machine (`#step27-layout-history`) ↗</a>
- <a href="../../../examples/#step29-themes-and-i18n" target="_blank" rel="noopener">Themes & i18n (`#step29-themes-and-i18n`) ↗</a>
- <a href="../../../examples/#step30-keyboard-a11y" target="_blank" rel="noopener">Keyboard Shortcuts & A11y (`#step30-keyboard-a11y`) ↗</a>

---

## 1. Unified Controller Across All 4 Frameworks (`RedDokiaController`)

In React, Vue 3, Svelte 5, and Vanilla TS, you can **call all 42 `RedDokiaController` methods (`openView()`, `closeView()`, `resetLayout()`, etc.) directly on the component Ref / instance** or receive the controller via `onReady`.

::: code-group

```tsx [React]
import React, { useRef } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';

export default function App() {
  const dockRef = useRef<RedDokiaController>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header>
        <button onClick={() => dockRef.current?.openView('terminal')}>
          Open Terminal
        </button>
        <button onClick={() => dockRef.current?.resetLayout()}>
          Reset
        </button>
      </header>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia ref={dockRef} defaultLayout={LAYOUT} views={VIEWS} />
      </div>
    </div>
  );
}
```

```vue [Vue 3]
<script setup lang="ts">
import { ref } from 'vue';
import { RedDokia, type RedDokiaVueExpose } from 'reddokia/vue';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
</script>

<template>
  <div style="display: flex; flex-direction: column; height: 100vh">
    <header>
      <button @click="dockRef?.openView('terminal')">Open Terminal</button>
      <button @click="dockRef?.resetLayout()">Reset</button>
    </header>
    <div style="flex: 1; min-height: 0">
      <RedDokia ref="dockRef" :defaultLayout="LAYOUT" :views="VIEWS" />
    </div>
  </div>
</template>
```

```svelte [Svelte 5]
<script lang="ts">
  import {
    RedDokia,
    type RedDokiaSvelteComponentInstance,
  } from 'reddokia/svelte';
  import { LAYOUT } from './layoutSchema';
  import { VIEWS } from './viewsSchema';

  let dockRef: RedDokiaSvelteComponentInstance | undefined = $state();
</script>

<div style="display: flex; flex-direction: column; height: 100vh;">
  <header>
    <button onclick={() => dockRef?.openView('terminal')}>Open Terminal</button>
    <button onclick={() => dockRef?.resetLayout()}>Reset</button>
  </header>
  <div style="flex: 1; min-height: 0;">
    <RedDokia bind:this={dockRef} defaultLayout={LAYOUT} views={VIEWS} />
  </div>
</div>
```

```ts [Vanilla TS]
import { createRedDokia } from 'reddokia';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

const dock = createRedDokia(document.getElementById('app')!, {
  defaultLayout: LAYOUT,
  views: VIEWS,
});

// Call any RedDokiaController method directly on the returned instance
dock.openView('terminal');
dock.resetLayout();
```

:::

### Essential `RedDokiaController` Methods Cheat Sheet

| Category | Method | Description |
| :--- | :--- | :--- |
| **Views & Tabs** | `openView(viewId, options?)` | Open a registered or dynamic view and focus its tab |
| | `closeView(viewId)` | Close a view (respects `onBeforeCloseView` guard) |
| | `updateView(viewId, patch)` | Patch tab `title`, `badge`, `dirty`, or `params` at runtime |
| | `togglePinView(viewId)` / `setViewDirty(viewId, dirty)` | Toggle tab pin state / set unsaved (`●`) indicator |
| **Split & Dock** | `splitActiveGroup('horizontal' \| 'vertical')` | Split the currently focused group right or down |
| | `dockViewToGroup(viewId, targetGroupId, zone)` | Dock a view to `'left' \| 'right' \| 'top' \| 'bottom' \| 'center'` of a group |
| | `dockViewToEdge(viewId, slot)` | Dock a view into a peripheral `EdgeSlot` |
| | `toggleMaximizeGroup(groupId?)` | Toggle full-screen Zen Mode maximization for a group |
| **Edge & Drawers** | `toggleEdgeSlot(slot)` | Toggle a peripheral `EdgeSlot` open or collapsed |
| | `toggleEdgeSlotDrawer(slot)` | Switch an `EdgeSlot` between pinned split and slide-over drawer mode |
| **Float & Pop-out** | `floatView(viewId, rect?)` / `floatGroup(groupId, rect?)` | Detach a view or multi-tab group into a floating window |
| | `popoutView(viewId, rect?)` / `popoutGroup(groupId, rect?)` | Detach into a separate OS browser window (`window.open`) |
| **History & JSON** | `undoLayout()` / `redoLayout()` | Undo or redo layout structural changes |
| | `exportLayoutJson()` / `importLayoutJson(json)` | Export current layout state to a JSON string or restore it |
| | `resetLayout()` | Reset back to initial `defaultLayout` |
| **Theme & Locale** | `setTheme(themeId)` / `setLocale('ko' \| 'en')` | Switch active theme or UI language at runtime |

---

## 2. `localStorage` Auto-Persistence (`storageKey`) & JSON Serialization

Provide `storageKey` to automatically persist user-adjusted split ratios, open tabs, floating window coordinates, drawer settings, and active theme in `localStorage`. Increment `storageVersion` whenever you ship a new default layout structure and want existing users to migrate cleanly:

```tsx
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  storageKey="my-studio-layout"
  storageVersion={2} // Safely migrates to the new defaultLayout when incremented
/>
```

To save and restore user layouts via a remote database or file download, use the JSON snapshot APIs:
```ts
const snapshotJson = dock.exportLayoutJson();
// Later, restore the snapshot:
const ok = dock.importLayoutJson(snapshotJson);
```

---

## 3. Workspace Layout Presets (`presets`)

Register one-click layout presets in the top `Layout` menu and Command Palette (`Ctrl+K`) for different workflows:

```ts
presets: [
  {
    id: 'coding-mode',
    label: 'Coding Layout',
    description: 'Left file tree + center editor + bottom terminal',
    layout: {
      left: ['explorer'],
      center: ['editor'],
      bottom: ['terminal'],
    },
  },
  {
    id: 'debug-mode',
    label: '3D Debug Layout',
    description: 'Center viewport + right inspector focus mode',
    themeId: 'midnight', // Optionally switch theme when preset is applied
    layout: {
      center: ['viewport'],
      right: ['inspector'],
    },
  },
]
```

---

## 4. Theme Tokens (`themes` / `customTheme`) & Localization (`locale`)

### Built-in Themes & Brand Token Overrides
Choose from 6 built-in themes (`'dark'`, `'light'`, `'midnight'`, `'cyberpunk'`, `'forest'`, `'sunset'`) via `defaultThemeId`, or override brand colors, corner radius, and island gap on the fly with `customTheme`:

```tsx
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  defaultThemeId="dark"
  customTheme={{
    islandGap: 6,
    islandRadius: '10px',
    accent: '#6366f1',
    shellBg: '#0b0d13',
    editorBg: '#11141d',
  }}
/>
```

### English / Korean Localization & String Overrides
Set `locale: 'en' | 'ko'` to switch all built-in menus, tooltips, and toast notifications, and use `localeStrings` to override specific labels:

```tsx
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  locale="en"
  localeStrings={{
    emptyCenterMessage: 'Select a file from the explorer to start editing.',
    searchCommandPlaceholder: 'Search commands or panels (Ctrl+K)...',
  }}
/>
```

---

## 5. Built-in Keyboard Shortcuts & Accessibility (A11y)

When `enableShortcuts={true}` (default), the following shortcuts work out of the box:

| Shortcut | Action |
| :--- | :--- |
| `Ctrl/Cmd + K` or `Ctrl/Cmd + Shift + P` | Open Command Palette |
| `Ctrl + Tab` | Open MRU Quick Tab Switcher |
| `Alt + Z` | Toggle active group maximization (`Zen Mode`) |
| `Ctrl/Cmd + Alt + Z` / `Ctrl/Cmd + Alt + Y` | Undo / Redo layout structural changes |
| `Alt + Arrow (←/→/↑/↓)` | Move focus to adjacent docked group (Left / Right / Up / Down) |
| Focus sash + `Arrow (←/→/↑/↓)` | Resize split ratio via keyboard (hold `Shift` for faster steps) |
