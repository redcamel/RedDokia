import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript keyboard shortcut manager with nested `.reddokia-root` isolation.
 *
 * @ko 중첩된 `.reddokia-root` 인스턴스 간 이벤트 간섭을 격리하면서 워크벤치 전역 단축키(Ctrl+K, Shift+Esc, Alt+방향키, Alt+Z/Y 등)를 처리하는 순수 TypeScript 매니저입니다.
 */
export class ShortcutManager {
  #store: RedDokiaStore;
  #getRootElement: () => HTMLElement | null;
  #onFocusPaletteInput: () => void;
  #boundOnKeyDown: (e: KeyboardEvent) => void;

  constructor(
    store: RedDokiaStore,
    getRootElement: () => HTMLElement | null,
    onFocusPaletteInput: () => void
  ) {
    this.#store = store;
    this.#getRootElement = getRootElement;
    this.#onFocusPaletteInput = onFocusPaletteInput;

    this.#boundOnKeyDown = (e: KeyboardEvent) => {
      const storeRef = this.#store;
      if (storeRef.options.enableShortcuts === false) return;

      const rootEl = this.#getRootElement();
      if (!rootEl) return;

      const { key, ctrlKey, metaKey, shiftKey, altKey, target } = e;
      const targetEl = (target as HTMLElement | null) ?? document.activeElement;
      if (targetEl instanceof Element) {
        const closestWorkbench = targetEl.closest('.reddokia-root');
        if (closestWorkbench && closestWorkbench !== rootEl) {
          return;
        }
      }

      const isMod = ctrlKey || metaKey;
      const lowerKey = key.toLowerCase();

      // Ctrl/Cmd + K: Command Palette
      if (isMod && lowerKey === 'k') {
        e.preventDefault();
        storeRef.commandPaletteOpen = !storeRef.commandPaletteOpen;
        storeRef.commandQuery = '';
        storeRef.commandIndex = 0;
        storeRef.notify();
        if (storeRef.commandPaletteOpen) {
          this.#onFocusPaletteInput();
        }
        return;
      }

      // Shift + Escape: Quick MRU Switcher
      if (shiftKey && key === 'Escape') {
        e.preventDefault();
        const { mruViewIds, quickSwitchOpen, quickSwitchIndex, controller } =
          storeRef;
        if (quickSwitchOpen) {
          const targetId = mruViewIds[quickSwitchIndex] || mruViewIds[0];
          storeRef.quickSwitchOpen = false;
          if (targetId) {
            controller.openView(targetId);
          } else {
            storeRef.notify();
          }
        } else {
          storeRef.quickSwitchOpen = true;
          storeRef.quickSwitchIndex = mruViewIds.length > 1 ? 1 : 0;
          storeRef.notify();
        }
        return;
      }

      if (storeRef.quickSwitchOpen) {
        const { mruViewIds, quickSwitchIndex, controller } = storeRef;
        if (key === 'ArrowDown' || key === 'Tab') {
          e.preventDefault();
          const len = Math.max(1, mruViewIds.length);
          storeRef.quickSwitchIndex = (quickSwitchIndex + 1) % len;
          storeRef.notify();
          return;
        }
        if (key === 'ArrowUp') {
          e.preventDefault();
          const len = Math.max(1, mruViewIds.length);
          storeRef.quickSwitchIndex = (quickSwitchIndex - 1 + len) % len;
          storeRef.notify();
          return;
        }
        if (key === 'Enter') {
          e.preventDefault();
          const targetId = mruViewIds[quickSwitchIndex] || mruViewIds[0];
          storeRef.quickSwitchOpen = false;
          if (targetId) {
            controller.openView(targetId);
          } else {
            storeRef.notify();
          }
          return;
        }
      }

      // Escape: close transient modals or exit Zen Mode
      if (key === 'Escape') {
        let changed = false;
        if (storeRef.commandPaletteOpen) {
          storeRef.commandPaletteOpen = false;
          changed = true;
        }
        if (storeRef.quickSwitchOpen) {
          storeRef.quickSwitchOpen = false;
          changed = true;
        }
        if (storeRef.contextMenu) {
          storeRef.contextMenu = null;
          changed = true;
        }
        if (storeRef.activeTopMenu) {
          storeRef.activeTopMenu = null;
          changed = true;
        }
        if (storeRef.renamingTab) {
          storeRef.renamingTab = null;
          changed = true;
        }
        if (changed) {
          storeRef.notify();
          return;
        }
        if (storeRef.layoutState.maximizedGroupId) {
          storeRef.setLayoutState((prev) => ({
            ...prev,
            maximizedGroupId: null,
          }));
        }
        return;
      }

      const targetHtml = target as HTMLElement | null;
      const tag = targetHtml?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        targetHtml?.isContentEditable
      ) {
        return;
      }

      // Ctrl/Cmd + B: Toggle Left Sidebar
      if (isMod && !shiftKey && lowerKey === 'b') {
        e.preventDefault();
        storeRef.toggleSidePanel('left');
        return;
      }

      // Ctrl/Cmd + J: Toggle Bottom Panel
      if (isMod && !shiftKey && lowerKey === 'j') {
        e.preventDefault();
        storeRef.toggleSidePanel('bottom');
        return;
      }

      const { controller } = storeRef;

      // Alt + Z / Alt + Shift + Z / Alt + Y: Undo / Redo layout
      if (altKey && lowerKey === 'z') {
        e.preventDefault();
        if (shiftKey) {
          controller.redoLayout();
        } else {
          controller.undoLayout();
        }
        return;
      }
      if (altKey && lowerKey === 'y') {
        e.preventDefault();
        controller.redoLayout();
        return;
      }

      // Alt + Arrow keys: Directional group focus
      if (altKey && !isMod && !shiftKey) {
        if (key === 'ArrowLeft') {
          e.preventDefault();
          controller.focusAdjacentGroup('left');
          return;
        }
        if (key === 'ArrowRight') {
          e.preventDefault();
          controller.focusAdjacentGroup('right');
          return;
        }
        if (key === 'ArrowUp') {
          e.preventDefault();
          controller.focusAdjacentGroup('up');
          return;
        }
        if (key === 'ArrowDown') {
          e.preventDefault();
          controller.focusAdjacentGroup('down');
          return;
        }
        if (key === ']') {
          e.preventDefault();
          controller.focusNextGroup(false);
          return;
        }
        if (key === '[') {
          e.preventDefault();
          controller.focusNextGroup(true);
          return;
        }
        if (lowerKey === 'm') {
          e.preventDefault();
          storeRef.toggleMaximizeGroup();
          return;
        }
        if (lowerKey === 'f') {
          e.preventDefault();
          const activeId = storeRef.getActiveViewId();
          if (activeId) {
            storeRef.floatView(activeId);
          }
          return;
        }
        if (lowerKey === 'w') {
          e.preventDefault();
          const activeId = storeRef.getActiveViewId();
          if (activeId) {
            storeRef.requestCloseView(activeId);
          }
          return;
        }
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.#boundOnKeyDown);
    }
  }

  public destroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.#boundOnKeyDown);
    }
  }
}
