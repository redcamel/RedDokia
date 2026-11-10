# Shortcuts & Accessibility

Reference for built-in keyboard shortcuts, pointer drag gestures, and WAI-ARIA accessibility support.

---

## Built-in Keyboard Shortcuts

Active when `enableShortcuts={true}` (default) on `<RedDokiaWorkbench />`. Pass `enableShortcuts={false}` if your host application manages all global keybindings itself.

| Shortcut (Windows / Linux · macOS) | Action |
| :--- | :--- |
| `Ctrl + K` · `Cmd + K` | Open Command Palette (search views, split commands, themes, and presets) |
| `Ctrl + B` · `Cmd + B` | Toggle top-left sidebar (`left-top`) |
| `Ctrl + J` · `Cmd + J` | Toggle bottom panel (`bottom`) |
| `Alt + ← / → / ↑ / ↓` | Move focus spatially to the nearest adjacent group |
| `Alt + Z` | Undo structural layout change (`undoLayout`) |
| `Alt + Shift + Z` | Redo structural layout change (`redoLayout`) |
| `Shift + Escape` | Toggle Zen Mode maximize on the active group |
| `F2` *(when tab focused)* | Start inline tab rename (`renamable: true` tabs) |
| `Delete` *(when tab focused)* | Close focused tab (returns tab to main window in multi-tab popouts) |
| `← / → / Home / End` *(when tab bar focused)* | Navigate and activate tabs across grid, floating, and popout tab bars |
| `← / → / ↑ / ↓ / Home / End / Enter` *(when sash focused)* | Resize sashes via keyboard and press `Enter` to equalize |
| `Escape` | Cancel an active tab/group drag or close open menus and modals |

---

## Pointer & Drag Gestures

| Gesture | Action |
| :--- | :--- |
| **Drag tab → group center / top / bottom / left / right** | Merge tab or split target group using the 5-zone dock compass |
| **Drag tab → outermost container edge** | Create a new root-level split along the top, bottom, left, or right edge |
| **Drag tab → outer side rail bucket** | Dock tab into the corresponding `edgeSlot` tool group |
| **Hold `Alt` while dragging a tab** | Bypass dock snapping and detach into a floating window at pointer position |
| **Drag empty group header space → another group** | Swap tab lists between both groups in place (`swapGroups`) |
| **Double-click tab** | Promote a preview tab to permanent (or start inline rename on `renamable` tabs) |
| **Double-click empty tab bar area** | Toggle Zen Mode maximize for that group |
| **Mouse wheel over tab bar** | Scroll overflowing tabs horizontally |
| **Double-click sash or 2D corner (`+`)** | Equalize sibling split ratios |

---

## Accessibility (WAI-ARIA & Reduced Motion)

- **Semantic Roles**: Tab bars (`role="tablist"`), tabs (`role="tab"`, `aria-selected`), sashes (`role="separator"`, `aria-orientation`, `aria-valuenow`), menus (`role="menu"`, `role="menuitem"`), and edge rail toggles (`aria-expanded`, `aria-pressed`) expose standard ARIA state attributes.
- **Keyboard Focus Visibility**: Interactive controls, tabs, menu items, and 1D/2D sashes render clear `:focus-visible` outlines and highlights.
- **Reduced Motion**: Transitions respect `@media (prefers-reduced-motion: reduce)` by disabling slide and overlay motion when requested by the operating system.

---

## See Also

- **Live Examples**:
  - <a href="../../../examples/#step11-compass-docking" target="_blank" rel="noopener">Step 11 · 5-Zone Dock Compass & Group Swap ↗</a>
  - <a href="../../../examples/#step30-resize-a11y" target="_blank" rel="noopener">Step 30 · Keyboard Sash Resizing & Accessibility ↗</a>
