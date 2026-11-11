import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript keyboard shortcut manager with nested `.reddokia-root` isolation.
 *
 * @ko 중첩된 `.reddokia-root` 인스턴스 간 이벤트 간섭을 격리하면서 워크벤치 전역 단축키(Ctrl+K, Shift+Esc, Alt+방향키, Alt+Z/Y 등)를 처리하는 순수 TypeScript 매니저입니다.
 */
export class ShortcutManager {
  private store: RedDokiaStore;
  private getRootElement: () => HTMLElement | null;
  private onFocusPaletteInput: () => void;
  private boundOnKeyDown: (e: KeyboardEvent) => void;

  constructor(
    store: RedDokiaStore,
    getRootElement: () => HTMLElement | null,
    onFocusPaletteInput: () => void
  ) {
    this.store = store;
    this.getRootElement = getRootElement;
    this.onFocusPaletteInput = onFocusPaletteInput;

    this.boundOnKeyDown = (e: KeyboardEvent) => {
      if (this.store.options.enableShortcuts === false) return;

      const rootEl = this.getRootElement();
      if (!rootEl) return;

      const targetEl = (e.target as HTMLElement | null) ?? document.activeElement;
      if (targetEl instanceof Element) {
        const closestWorkbench = targetEl.closest('.reddokia-root');
        if (closestWorkbench && closestWorkbench !== rootEl) {
          return;
        }
      }

      const isMod = e.ctrlKey || e.metaKey;

      // Ctrl/Cmd + K: Command Palette
      if (isMod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.store.commandPaletteOpen = !this.store.commandPaletteOpen;
        this.store.commandQuery = '';
        this.store.commandIndex = 0;
        this.store.notify();
        if (this.store.commandPaletteOpen) {
          this.onFocusPaletteInput();
        }
        return;
      }

      // Shift + Escape: Quick MRU Switcher
      if (e.shiftKey && e.key === 'Escape') {
        e.preventDefault();
        if (this.store.quickSwitchOpen) {
          const targetId =
            this.store.mruViewIds[this.store.quickSwitchIndex] ||
            this.store.mruViewIds[0];
          this.store.quickSwitchOpen = false;
          if (targetId) {
            this.store.controller.openView(targetId);
          } else {
            this.store.notify();
          }
        } else {
          this.store.quickSwitchOpen = true;
          this.store.quickSwitchIndex = this.store.mruViewIds.length > 1 ? 1 : 0;
          this.store.notify();
        }
        return;
      }

      if (this.store.quickSwitchOpen) {
        if (e.key === 'ArrowDown' || e.key === 'Tab') {
          e.preventDefault();
          const len = Math.max(1, this.store.mruViewIds.length);
          this.store.quickSwitchIndex = (this.store.quickSwitchIndex + 1) % len;
          this.store.notify();
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          const len = Math.max(1, this.store.mruViewIds.length);
          this.store.quickSwitchIndex =
            (this.store.quickSwitchIndex - 1 + len) % len;
          this.store.notify();
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          const targetId =
            this.store.mruViewIds[this.store.quickSwitchIndex] ||
            this.store.mruViewIds[0];
          this.store.quickSwitchOpen = false;
          if (targetId) {
            this.store.controller.openView(targetId);
          } else {
            this.store.notify();
          }
          return;
        }
      }

      // Escape: close transient modals or exit Zen Mode
      if (e.key === 'Escape') {
        let changed = false;
        if (this.store.commandPaletteOpen) {
          this.store.commandPaletteOpen = false;
          changed = true;
        }
        if (this.store.quickSwitchOpen) {
          this.store.quickSwitchOpen = false;
          changed = true;
        }
        if (this.store.contextMenu) {
          this.store.contextMenu = null;
          changed = true;
        }
        if (this.store.activeTopMenu) {
          this.store.activeTopMenu = null;
          changed = true;
        }
        if (this.store.renamingTab) {
          this.store.renamingTab = null;
          changed = true;
        }
        if (changed) {
          this.store.notify();
          return;
        }
        if (this.store.layoutState.maximizedGroupId) {
          this.store.setLayoutState((prev) => ({
            ...prev,
            maximizedGroupId: null,
          }));
        }
        return;
      }

      const tag = (e.target as HTMLElement)?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      // Ctrl/Cmd + B: Toggle Left Sidebar
      if (isMod && !e.shiftKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        this.store.toggleSidePanel('left');
        return;
      }

      // Ctrl/Cmd + J: Toggle Bottom Panel
      if (isMod && !e.shiftKey && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        this.store.toggleSidePanel('bottom');
        return;
      }

      // Alt + Z / Alt + Shift + Z / Alt + Y: Undo / Redo layout
      if (e.altKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          this.store.controller.redoLayout();
        } else {
          this.store.controller.undoLayout();
        }
        return;
      }
      if (e.altKey && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        this.store.controller.redoLayout();
        return;
      }

      // Alt + Arrow keys: Directional group focus
      if (e.altKey && !isMod && !e.shiftKey) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.store.controller.focusAdjacentGroup('left');
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.store.controller.focusAdjacentGroup('right');
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.store.controller.focusAdjacentGroup('up');
          return;
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.store.controller.focusAdjacentGroup('down');
          return;
        }
        if (e.key === ']') {
          e.preventDefault();
          this.store.controller.focusNextGroup(false);
          return;
        }
        if (e.key === '[') {
          e.preventDefault();
          this.store.controller.focusNextGroup(true);
          return;
        }
        if (e.key.toLowerCase() === 'm') {
          e.preventDefault();
          this.store.toggleMaximizeGroup();
          return;
        }
        if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          const activeId = this.store.getActiveViewId();
          if (activeId) {
            this.store.floatView(activeId);
          }
          return;
        }
        if (e.key.toLowerCase() === 'w') {
          e.preventDefault();
          const activeId = this.store.getActiveViewId();
          if (activeId) {
            this.store.requestCloseView(
              activeId,
              this.store.layoutState.activeGroupId
            );
          }
          return;
        }
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.boundOnKeyDown);
    }
  }

  public destroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.boundOnKeyDown);
    }
  }
}
