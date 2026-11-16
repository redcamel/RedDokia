import { createSvgIconElement } from '../icons/svgRegistry';
import type { RedDokiaCommandItem } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import { buildWorkbenchCommands } from '../interactions/CommandRegistry';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

/**
 * Vanilla DOM renderer for the Command Palette (`Ctrl+K`) and Quick MRU Switcher (`Shift+Escape`).
 *
 * @ko 커맨드 팔레트(`Ctrl+K`)와 최근 사용 뷰 빠른 전환기(`Shift+Escape`) 모달을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class CommandPaletteDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #onStartKeyboardResizeSash: () => void;
  #customIconBridge?: CustomIconBridge;

  #cmdBackdropEl: HTMLDivElement | null = null;
  #cmdInputEl: HTMLInputElement | null = null;
  #cmdClearBtnEl: HTMLButtonElement | null = null;
  #cmdListEl: HTMLDivElement | null = null;
  #cmdFooterHintEl: HTMLSpanElement | null = null;
  #filteredCommands: RedDokiaCommandItem[] = [];

  #quickBackdropEl: HTMLDivElement | null = null;
  #iconCleanups: Array<() => void> = [];

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    onStartKeyboardResizeSash: () => void,
    customIconBridge?: CustomIconBridge
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#onStartKeyboardResizeSash = onStartKeyboardResizeSash;
    this.#customIconBridge = customIconBridge;
  }

  public focusInput(): void {
    setTimeout(() => {
      this.#cmdInputEl?.focus();
    }, 15);
  }

  public sync(): void {
    this.#clearIconCleanups();
    this.#syncCommandPalette();
    this.#syncQuickSwitcher();
  }

  #syncCommandPalette(): void {
    if (!this.#store.commandPaletteOpen) {
      if (this.#cmdBackdropEl) {
        this.#cmdBackdropEl.remove();
        this.#cmdBackdropEl = null;
        this.#cmdInputEl = null;
        this.#cmdClearBtnEl = null;
        this.#cmdListEl = null;
        this.#cmdFooterHintEl = null;
      }
      return;
    }

    const {
      palettePlaceholder,
      paletteClearTooltip,
      paletteFooterHint,
    } = this.#store.getLocaleStrings();

    if (!this.#cmdBackdropEl) {
      this.#cmdBackdropEl = document.createElement('div');
      this.#cmdBackdropEl.className = 'rd-cmd-backdrop';
      this.#cmdBackdropEl.addEventListener('pointerdown', () => {
        this.#store.commandPaletteOpen = false;
        this.#store.notify();
      });

      const modal = document.createElement('div');
      modal.className = 'rd-cmd-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.addEventListener('pointerdown', (e) => e.stopPropagation());

      const inputRow = document.createElement('div');
      inputRow.className = 'rd-cmd-input-row';
      const searchSvg = createSvgIconElement('Search', 'rd-cmd-search-svg');
      if (searchSvg) inputRow.appendChild(searchSvg);

      this.#cmdInputEl = document.createElement('input');
      this.#cmdInputEl.type = 'text';
      this.#cmdInputEl.className = 'rd-cmd-input';
      this.#cmdInputEl.addEventListener('input', () => {
        this.#store.commandQuery = this.#cmdInputEl?.value || '';
        this.#store.commandIndex = 0;
        this.#renderCommandList();
      });
      this.#cmdInputEl.addEventListener('keydown', (e) => {
        const count = this.#filteredCommands.length;
        const { key } = e;
        if (key === 'ArrowDown') {
          e.preventDefault();
          this.#store.commandIndex =
            count > 0 ? (this.#store.commandIndex + 1) % count : 0;
          this.#renderCommandList();
        } else if (key === 'ArrowUp') {
          e.preventDefault();
          this.#store.commandIndex =
            count > 0 ? (this.#store.commandIndex - 1 + count) % count : 0;
          this.#renderCommandList();
        } else if (
          key === 'Enter' &&
          this.#filteredCommands[this.#store.commandIndex]
        ) {
          e.preventDefault();
          const item = this.#filteredCommands[this.#store.commandIndex];
          this.#store.commandPaletteOpen = false;
          item.action(this.#store.controller);
          this.#store.notify();
        } else if (key === 'Escape') {
          e.preventDefault();
          this.#store.commandPaletteOpen = false;
          this.#store.notify();
        }
      });
      inputRow.appendChild(this.#cmdInputEl);

      this.#cmdClearBtnEl = document.createElement('button');
      this.#cmdClearBtnEl.type = 'button';
      this.#cmdClearBtnEl.className = 'rd-group-action-btn';
      const clearSvg = createSvgIconElement('X', 'rd-group-action-svg');
      if (clearSvg) this.#cmdClearBtnEl.appendChild(clearSvg);
      this.#cmdClearBtnEl.addEventListener('click', () => {
        this.#store.commandQuery = '';
        this.#store.commandIndex = 0;
        if (this.#cmdInputEl) {
          this.#cmdInputEl.value = '';
          this.#cmdInputEl.focus();
        }
        this.#renderCommandList();
      });
      inputRow.appendChild(this.#cmdClearBtnEl);

      const escKbd = document.createElement('span');
      escKbd.className = 'rd-kbd';
      escKbd.textContent = 'Esc';
      inputRow.appendChild(escKbd);

      modal.appendChild(inputRow);

      this.#cmdListEl = document.createElement('div');
      this.#cmdListEl.className = 'rd-cmd-list';
      this.#cmdListEl.setAttribute('role', 'listbox');
      modal.appendChild(this.#cmdListEl);

      const footer = document.createElement('div');
      footer.className = 'rd-cmd-footer';
      this.#cmdFooterHintEl = document.createElement('span');
      footer.appendChild(this.#cmdFooterHintEl);
      const countSpan = document.createElement('span');
      countSpan.setAttribute('data-cmd-count', 'true');
      footer.appendChild(countSpan);
      modal.appendChild(footer);

      this.#cmdBackdropEl.appendChild(modal);
      this.#rootEl.appendChild(this.#cmdBackdropEl);
      this.focusInput();
    }

    const { commandQuery } = this.#store;
    if (this.#cmdInputEl) {
      this.#cmdInputEl.placeholder = palettePlaceholder;
      if (this.#cmdInputEl.value !== commandQuery) {
        this.#cmdInputEl.value = commandQuery;
      }
    }
    if (this.#cmdClearBtnEl) {
      this.#cmdClearBtnEl.title = paletteClearTooltip || '검색어 지우기';
      this.#cmdClearBtnEl.style.display = commandQuery ? '' : 'none';
    }
    if (this.#cmdFooterHintEl) {
      this.#cmdFooterHintEl.textContent =
        paletteFooterHint ||
        '↑↓ 이동 · Enter 실행 · Ctrl+B/J 사이드바 · Shift+Esc 최근 뷰 전환';
    }

    this.#renderCommandList();
  }

  #renderCommandList(): void {
    if (!this.#cmdListEl) return;
    const { paletteEmpty } = this.#store.getLocaleStrings();
    const { commandQuery, commandIndex, controller } = this.#store;
    this.#filteredCommands = buildWorkbenchCommands(
      this.#store,
      this.#onStartKeyboardResizeSash
    );
    if (this.#cmdClearBtnEl) {
      this.#cmdClearBtnEl.style.display = commandQuery ? '' : 'none';
    }
    const countSpan = this.#cmdBackdropEl?.querySelector('[data-cmd-count]');
    if (countSpan) {
      countSpan.textContent = `${this.#filteredCommands.length} commands`;
    }

    this.#cmdListEl.innerHTML = '';
    if (this.#filteredCommands.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rd-cmd-empty';
      empty.textContent = paletteEmpty;
      this.#cmdListEl.appendChild(empty);
      return;
    }

    for (let idx = 0; idx < this.#filteredCommands.length; idx++) {
      const { icon, category, label, shortcut, action } =
        this.#filteredCommands[idx];
      const isSelected = idx === commandIndex;
      const itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.setAttribute('role', 'option');
      itemBtn.setAttribute('aria-selected', String(isSelected));
      itemBtn.className = `rd-cmd-item${isSelected ? ' selected' : ''}`;

      const left = document.createElement('div');
      left.className = 'rd-cmd-item-left';
      if (icon) {
        if (typeof icon === 'string') {
          const svg = createSvgIconElement(icon, 'rd-cmd-item-svg');
          if (svg) left.appendChild(svg);
        } else {
          const cleanup = renderIconIntoDom(
            left,
            icon,
            'rd-cmd-item-svg',
            this.#customIconBridge
          );
          if (cleanup) this.#iconCleanups.push(cleanup);
        }
      } else {
        const svg = createSvgIconElement('Command', 'rd-cmd-item-svg');
        if (svg) left.appendChild(svg);
      }

      if (category) {
        const cat = document.createElement('span');
        cat.className = 'rd-cmd-cat';
        cat.textContent = category;
        left.appendChild(cat);
      }
      const lbl = document.createElement('span');
      lbl.textContent = label;
      left.appendChild(lbl);
      itemBtn.appendChild(left);

      if (shortcut) {
        const kbd = document.createElement('span');
        kbd.className = 'rd-kbd';
        kbd.textContent = shortcut;
        itemBtn.appendChild(kbd);
      }

      itemBtn.addEventListener('mouseenter', () => {
        this.#store.commandIndex = idx;
      });
      itemBtn.addEventListener('click', () => {
        this.#store.commandPaletteOpen = false;
        action(controller);
        this.#store.notify();
      });

      this.#cmdListEl.appendChild(itemBtn);
    }
  }

  #syncQuickSwitcher(): void {
    const { quickSwitchOpen, mruViewIds: mruList, quickSwitchIndex, controller } =
      this.#store;
    if (!quickSwitchOpen) {
      if (this.#quickBackdropEl) {
        this.#quickBackdropEl.remove();
        this.#quickBackdropEl = null;
      }
      return;
    }

    if (!this.#quickBackdropEl) {
      this.#quickBackdropEl = document.createElement('div');
      this.#quickBackdropEl.className = 'rd-cmd-backdrop';
      this.#quickBackdropEl.addEventListener('pointerdown', () => {
        this.#store.quickSwitchOpen = false;
        this.#store.notify();
      });
      this.#rootEl.appendChild(this.#quickBackdropEl);
    }

    this.#quickBackdropEl.innerHTML = '';
    const { quickSwitcherTitle, paletteEmpty } =
      this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();

    const modal = document.createElement('div');
    modal.className = 'rd-cmd-modal';
    modal.style.maxWidth = '420px';
    modal.addEventListener('pointerdown', (e) => e.stopPropagation());

    const header = document.createElement('div');
    header.className = 'rd-cmd-input-row';
    const histIcon = createSvgIconElement('History', 'rd-cmd-search-svg');
    if (histIcon) header.appendChild(histIcon);
    const titleSpan = document.createElement('span');
    titleSpan.style.fontWeight = '600';
    titleSpan.style.fontSize = '13px';
    titleSpan.style.flex = '1';
    titleSpan.textContent =
      quickSwitcherTitle || '최근 사용 뷰 전환 (Quick Switcher)';
    header.appendChild(titleSpan);
    const kbd = document.createElement('span');
    kbd.className = 'rd-kbd';
    kbd.textContent = 'Shift+Esc';
    header.appendChild(kbd);
    modal.appendChild(header);

    const list = document.createElement('div');
    list.className = 'rd-cmd-list';
    if (mruList.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rd-cmd-empty';
      empty.textContent = paletteEmpty;
      list.appendChild(empty);
    } else {
      for (let i = 0; i < mruList.length; i++) {
        const vid = mruList[i];
        const spec = viewsMap.get(vid);
        if (!spec) continue;
        const { icon, title } = spec;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `rd-cmd-item${
          i === quickSwitchIndex ? ' selected' : ''
        }`;
        const left = document.createElement('div');
        left.className = 'rd-cmd-item-left';
        const cleanup = renderIconIntoDom(
          left,
          icon,
          'rd-cmd-item-svg',
          this.#customIconBridge
        );
        if (cleanup) this.#iconCleanups.push(cleanup);
        const span = document.createElement('span');
        span.textContent = title;
        left.appendChild(span);
        btn.appendChild(left);

        const idBadge = document.createElement('span');
        idBadge.className = 'rd-kbd';
        idBadge.textContent = vid;
        btn.appendChild(idBadge);

        btn.addEventListener('click', () => {
          this.#store.quickSwitchOpen = false;
          controller.openView(vid);
        });
        list.appendChild(btn);
      }
    }

    modal.appendChild(list);
    this.#quickBackdropEl.appendChild(modal);
  }

  #clearIconCleanups(): void {
    for (let i = 0; i < this.#iconCleanups.length; i++) {
      this.#iconCleanups[i]();
    }
    this.#iconCleanups.length = 0;
  }

  public destroy(): void {
    this.#clearIconCleanups();
    if (this.#cmdBackdropEl) {
      this.#cmdBackdropEl.remove();
      this.#cmdBackdropEl = null;
    }
    if (this.#quickBackdropEl) {
      this.#quickBackdropEl.remove();
      this.#quickBackdropEl = null;
    }
  }
}
