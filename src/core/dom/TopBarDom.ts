import { createSvgIconElement } from '../icons/svgRegistry';
import {
  findGroupOfViewInTree,
  type RedDokiaStore,
} from '../RedDokiaStore';
import {
  type CustomIconBridge,
  invokeDomSlotHandler,
  renderIconIntoDom,
} from './domUtils';

/**
 * Vanilla DOM renderer for the top workbench menu & command bar (`.rd-topbar`).
 *
 * @ko 워크벤치 상단 툴바(`.rd-topbar`)를 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class TopBarDom {
  private store: RedDokiaStore;
  private rootEl: HTMLElement;
  private customIconBridge?: CustomIconBridge;
  private headerEl: HTMLElement | null = null;
  private leftClusterEl: HTMLDivElement | null = null;
  private rightClusterEl: HTMLDivElement | null = null;
  private customRightSlotEl: HTMLDivElement | null = null;
  private customSlotCleanup: (() => void) | null = null;
  private customSlotUpdate: ((ctrl: RedDokiaStore['controller']) => void) | null =
    null;
  private iconCleanups: Array<() => void> = [];

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.store = store;
    this.rootEl = rootEl;
    this.customIconBridge = customIconBridge;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.customRightSlotEl;
  }

  public sync(
    hasCustomRightSlot: boolean,
    onFocusPaletteInput: () => void,
    onCustomSlotHostChange?: () => void
  ): void {
    this.clearIconCleanups();
    const showTopBar = this.store.options.showTopBar ?? false;
    if (!showTopBar) {
      if (this.headerEl) {
        this.teardownCustomSlot();
        this.headerEl.remove();
        this.headerEl = null;
        this.leftClusterEl = null;
        this.rightClusterEl = null;
        this.customRightSlotEl = null;
        onCustomSlotHostChange?.();
      }
      return;
    }

    if (!this.headerEl) {
      this.headerEl = document.createElement('header');
      this.headerEl.className = 'rd-topbar';

      this.leftClusterEl = document.createElement('div');
      this.leftClusterEl.className = 'rd-topbar__left';
      this.headerEl.appendChild(this.leftClusterEl);

      this.rightClusterEl = document.createElement('div');
      this.rightClusterEl.className = 'rd-topbar__right';
      this.headerEl.appendChild(this.rightClusterEl);

      this.rootEl.insertBefore(this.headerEl, this.rootEl.firstChild);
    }

    const localeStrings = this.store.getLocaleStrings();
    const views = this.store.getNormalizedViewsList();
    const themes = this.store.getThemes();
    const presets = this.store.options.presets;
    const activeTopMenu = this.store.activeTopMenu;

    if (this.leftClusterEl) {
      this.leftClusterEl.innerHTML = '';

      if (this.store.options.logoText) {
        const logo = document.createElement('div');
        logo.className = 'rd-topbar__logo';
        logo.textContent = this.store.options.logoText;
        this.leftClusterEl.appendChild(logo);
      }

      if (this.store.options.title) {
        const titleSpan = document.createElement('span');
        titleSpan.className = 'rd-topbar__title';
        titleSpan.textContent = this.store.options.title;
        this.leftClusterEl.appendChild(titleSpan);
      }

      const menuNav = document.createElement('nav');
      menuNav.className = 'rd-topbar__nav';
      menuNav.addEventListener('pointerdown', (e) => e.stopPropagation());

      // 1. View menu
      menuNav.appendChild(
        this.buildDropdownMenu(
          'view',
          localeStrings.menuView || 'View',
          activeTopMenu,
          (dropEl) => {
            for (let i = 0; i < views.length; i++) {
              const v = views[i];
              const hostGrp = findGroupOfViewInTree(
                this.store.layoutState.rootGrid,
                v.id
              );
              const isFloating = (
                this.store.layoutState.floatingGroups || []
              ).some((fg) => fg.views.includes(v.id));
              const isOpen =
                Boolean(hostGrp && !hostGrp.collapsed) || isFloating;

              const btn = document.createElement('button');
              btn.type = 'button';
              btn.setAttribute('role', 'menuitem');
              btn.className = 'rd-topbar__dropdown-item';

              const lbl = document.createElement('span');
              lbl.className = 'rd-topbar__dropdown-label';
              const cleanup = renderIconIntoDom(
                lbl,
                v.icon || 'AppWindow',
                'rd-icon-sm rd-icon-accent',
                this.customIconBridge
              );
              if (cleanup) this.iconCleanups.push(cleanup);

              const txt = document.createElement('span');
              txt.className = 'rd-truncate';
              txt.textContent = v.title || v.id;
              lbl.appendChild(txt);
              btn.appendChild(lbl);

              const rightWrap = document.createElement('span');
              rightWrap.className = 'rd-topbar__dropdown-right';
              if (v.badge !== undefined && v.badge !== '') {
                const b = document.createElement('span');
                b.className = 'rd-tab-badge';
                b.textContent = String(v.badge);
                rightWrap.appendChild(b);
              }
              if (isOpen) {
                const checkSvg = createSvgIconElement(
                  'Check',
                  'rd-icon-xs rd-icon-teal'
                );
                if (checkSvg) rightWrap.appendChild(checkSvg);
              }
              btn.appendChild(rightWrap);

              btn.addEventListener('click', () => {
                this.store.controller.openView(v.id);
                this.store.activeTopMenu = null;
                this.store.notify();
              });
              dropEl.appendChild(btn);
            }
          }
        )
      );

      // 2. Layout menu
      menuNav.appendChild(
        this.buildDropdownMenu(
          'layout',
          localeStrings.menuLayout || 'Layout',
          activeTopMenu,
          (dropEl) => {
            if (presets && presets.length > 0) {
              for (let i = 0; i < presets.length; i++) {
                const p = presets[i];
                dropEl.appendChild(
                  this.createMenuItem(
                    p.label,
                    p.icon || 'Layout',
                    this.store.activePresetId === p.id ? '●' : undefined,
                    () => {
                      this.store.applyPreset(p.id);
                      this.store.activeTopMenu = null;
                      this.store.notify();
                    }
                  )
                );
              }
              dropEl.appendChild(this.createDivider());
            }

            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.undoLayout || '레이아웃 실행 취소 (Undo)',
                'Undo2',
                'Alt+Z',
                () => {
                  this.store.controller.undoLayout();
                  this.store.activeTopMenu = null;
                  this.store.notify();
                },
                !this.store.controller.canUndo()
              )
            );
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.redoLayout || '레이아웃 다시 실행 (Redo)',
                'Redo2',
                'Alt+Shift+Z',
                () => {
                  this.store.controller.redoLayout();
                  this.store.activeTopMenu = null;
                  this.store.notify();
                },
                !this.store.controller.canRedo()
              )
            );
            dropEl.appendChild(this.createDivider());
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.splitRight || '우측 분할 (Split Right)',
                'Columns',
                undefined,
                () => {
                  this.store.controller.splitActiveGroup('horizontal');
                  this.store.activeTopMenu = null;
                  this.store.notify();
                }
              )
            );
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.splitDown || '하단 분할 (Split Down)',
                'Rows',
                undefined,
                () => {
                  this.store.controller.splitActiveGroup('vertical');
                  this.store.activeTopMenu = null;
                  this.store.notify();
                }
              )
            );
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.toggleZenMode || '그룹 최대화 토글 (Zen Mode)',
                'Maximize2',
                'Shift+Esc',
                () => {
                  this.store.toggleMaximizeGroup();
                  this.store.activeTopMenu = null;
                  this.store.notify();
                }
              )
            );
            dropEl.appendChild(this.createDivider());
            for (let i = 0; i < themes.length; i++) {
              const t = themes[i];
              const isSelected = this.store.layoutState.themeId === t.id;
              const itemBtn = document.createElement('button');
              itemBtn.type = 'button';
              itemBtn.setAttribute('role', 'menuitem');
              itemBtn.className = 'rd-topbar__dropdown-item';
              const lbl = document.createElement('span');
              lbl.className = 'rd-topbar__dropdown-label';
              const palSvg = createSvgIconElement(
                'Palette',
                'rd-icon-sm rd-icon-teal'
              );
              if (palSvg) lbl.appendChild(palSvg);
              const span = document.createElement('span');
              span.textContent = t.label;
              lbl.appendChild(span);
              itemBtn.appendChild(lbl);
              if (isSelected) {
                const chk = createSvgIconElement(
                  'Check',
                  'rd-icon-xs rd-icon-teal'
                );
                if (chk) itemBtn.appendChild(chk);
              }
              itemBtn.addEventListener('click', () => {
                this.store.controller.setTheme(t.id);
                this.store.activeTopMenu = null;
                this.store.notify();
              });
              dropEl.appendChild(itemBtn);
            }
            dropEl.appendChild(this.createDivider());
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.resetLayout || '기본 레이아웃 초기화',
                'RotateCcw',
                undefined,
                () => {
                  this.store.resetLayout();
                  this.store.activeTopMenu = null;
                  this.store.notify();
                },
                false,
                true
              )
            );
          }
        )
      );

      this.leftClusterEl.appendChild(menuNav);
    }

    if (this.rightClusterEl) {
      this.rightClusterEl.innerHTML = '';

      const topRightSlotFn =
        (!hasCustomRightSlot &&
        typeof this.store.options.renderTopBarRight === 'function'
          ? (this.store.options.renderTopBarRight as any)
          : undefined) ?? this.store.options.mountTopBarRight;

      if (hasCustomRightSlot || topRightSlotFn) {
        if (!this.customRightSlotEl) {
          this.customRightSlotEl = document.createElement('div');
          this.customRightSlotEl.className = 'rd-topbar__right';
          if (topRightSlotFn) {
            const res = invokeDomSlotHandler(
              topRightSlotFn,
              this.customRightSlotEl,
              this.store.controller,
              { controller: this.store.controller }
            );
            if (typeof res === 'function') {
              this.customSlotCleanup = res;
            } else if (res && typeof res === 'object') {
              this.customSlotUpdate = res.update ?? null;
              this.customSlotCleanup = res.unmount ?? null;
            }
          }
          onCustomSlotHostChange?.();
        } else if (this.customSlotUpdate) {
          this.customSlotUpdate(this.store.controller);
        }
        this.rightClusterEl.appendChild(this.customRightSlotEl);
      } else if (this.customRightSlotEl) {
        this.teardownCustomSlot();
        this.customRightSlotEl = null;
        onCustomSlotHostChange?.();
      }

      const openPalette = () => {
        this.store.commandPaletteOpen = true;
        this.store.commandQuery = '';
        this.store.commandIndex = 0;
        this.store.notify();
        onFocusPaletteInput();
      };

      // Compact search icon button (< 640px)
      const searchIconBtn = document.createElement('button');
      searchIconBtn.type = 'button';
      searchIconBtn.className = 'rd-topbar__search-icon-btn';
      searchIconBtn.title = 'Command Palette (Ctrl+K)';
      const sIcon1 = createSvgIconElement(
        'Search',
        'rd-icon-sm rd-icon-accent'
      );
      if (sIcon1) searchIconBtn.appendChild(sIcon1);
      searchIconBtn.addEventListener('click', openPalette);
      this.rightClusterEl.appendChild(searchIconBtn);

      // Wide search bar button (>= 640px)
      const searchBtn = document.createElement('button');
      searchBtn.type = 'button';
      searchBtn.className = 'rd-topbar__search-btn';
      searchBtn.title = 'Command Palette (Ctrl+K)';
      const sLabel = document.createElement('span');
      sLabel.className = 'rd-topbar__dropdown-label';
      const sIcon2 = createSvgIconElement(
        'Search',
        'rd-icon-sm rd-icon-accent'
      );
      if (sIcon2) sLabel.appendChild(sIcon2);
      const sText = document.createElement('span');
      sText.className = 'rd-truncate';
      sText.textContent =
        localeStrings.searchCommandPlaceholder || '명령어 검색...';
      sLabel.appendChild(sText);
      searchBtn.appendChild(sLabel);
      const kbd = document.createElement('kbd');
      kbd.className = 'rd-kbd';
      kbd.textContent = 'Ctrl+K';
      searchBtn.appendChild(kbd);
      searchBtn.addEventListener('click', openPalette);
      this.rightClusterEl.appendChild(searchBtn);

      // Theme switcher pill group
      const themeSwitcher = document.createElement('div');
      themeSwitcher.className = 'rd-topbar__theme-switcher';
      for (let i = 0; i < themes.length; i++) {
        const t = themes[i];
        const isSelected = this.store.layoutState.themeId === t.id;
        const tBtn = document.createElement('button');
        tBtn.type = 'button';
        tBtn.className = `rd-topbar__theme-btn${
          isSelected ? ' rd-topbar__theme-btn--active' : ''
        }`;
        tBtn.textContent = t.label;
        tBtn.addEventListener('click', () => {
          this.store.controller.setTheme(t.id);
        });
        themeSwitcher.appendChild(tBtn);
      }
      this.rightClusterEl.appendChild(themeSwitcher);

      // History group (Undo / Redo)
      const histGroup = document.createElement('div');
      histGroup.className = 'rd-topbar__history-group';

      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'rd-topbar__icon-btn';
      undoBtn.disabled = !this.store.controller.canUndo();
      undoBtn.title =
        localeStrings.undoTooltip || '레이아웃 실행 취소 (Alt+Z)';
      const uSvg = createSvgIconElement('Undo2', 'rd-icon-sm');
      if (uSvg) undoBtn.appendChild(uSvg);
      undoBtn.addEventListener('click', () =>
        this.store.controller.undoLayout()
      );
      histGroup.appendChild(undoBtn);

      const redoBtn = document.createElement('button');
      redoBtn.type = 'button';
      redoBtn.className = 'rd-topbar__icon-btn';
      redoBtn.disabled = !this.store.controller.canRedo();
      redoBtn.title =
        localeStrings.redoTooltip || '레이아웃 다시 실행 (Alt+Shift+Z)';
      const rSvg = createSvgIconElement('Redo2', 'rd-icon-sm');
      if (rSvg) redoBtn.appendChild(rSvg);
      redoBtn.addEventListener('click', () =>
        this.store.controller.redoLayout()
      );
      histGroup.appendChild(redoBtn);

      this.rightClusterEl.appendChild(histGroup);

      // Reset layout icon button
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'rd-topbar__icon-btn';
      resetBtn.title =
        localeStrings.resetLayoutTooltip || '기본 레이아웃으로 초기화';
      const rstSvg = createSvgIconElement('RotateCcw', 'rd-icon-sm');
      if (rstSvg) resetBtn.appendChild(rstSvg);
      resetBtn.addEventListener('click', () => this.store.resetLayout());
      this.rightClusterEl.appendChild(resetBtn);
    }
  }

  private buildDropdownMenu(
    id: 'view' | 'layout' | 'theme',
    label: string,
    activeTopMenu: 'view' | 'layout' | 'theme' | null,
    populate: (dropEl: HTMLDivElement) => void
  ): HTMLDivElement {
    const wrap = document.createElement('div');
    wrap.className = 'rd-topbar__menu-wrap';

    const isOpen = activeTopMenu === id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.className = `rd-topbar__menu-btn${
      isOpen ? ' rd-topbar__menu-btn--open' : ''
    }`;
    const span = document.createElement('span');
    span.textContent = label;
    btn.appendChild(span);
    const chev = createSvgIconElement('ChevronDown', 'rd-icon-xs');
    if (chev) btn.appendChild(chev);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.store.activeTopMenu =
        this.store.activeTopMenu === id ? null : id;
      this.store.notify();
    });
    wrap.appendChild(btn);

    if (isOpen) {
      const drop = document.createElement('div');
      drop.setAttribute('role', 'menu');
      drop.className = 'rd-topbar__dropdown';
      drop.addEventListener('click', (e) => e.stopPropagation());
      populate(drop);
      wrap.appendChild(drop);
    }

    return wrap;
  }

  private createMenuItem(
    label: string,
    iconName: unknown,
    shortcut: string | undefined,
    onClick: () => void,
    disabled = false,
    danger = false
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'menuitem');
    btn.className = `rd-topbar__dropdown-item${
      danger ? ' rd-topbar__dropdown-item--danger' : ''
    }`;
    if (disabled) btn.disabled = true;

    const lbl = document.createElement('span');
    lbl.className = 'rd-topbar__dropdown-label';
    if (typeof iconName === 'string') {
      const svg = createSvgIconElement(
        iconName,
        danger ? 'rd-icon-sm' : 'rd-icon-sm rd-icon-accent'
      );
      if (svg) lbl.appendChild(svg);
    } else if (iconName) {
      const cleanup = renderIconIntoDom(
        lbl,
        iconName,
        danger ? 'rd-icon-sm' : 'rd-icon-sm rd-icon-accent',
        this.customIconBridge
      );
      if (cleanup) this.iconCleanups.push(cleanup);
    }
    const span = document.createElement('span');
    span.textContent = label;
    lbl.appendChild(span);
    btn.appendChild(lbl);

    if (shortcut) {
      const kbd = document.createElement('kbd');
      kbd.className = 'rd-kbd';
      kbd.textContent = shortcut;
      btn.appendChild(kbd);
    }

    btn.addEventListener('click', () => {
      if (!disabled) onClick();
    });
    return btn;
  }

  private createDivider(): HTMLDivElement {
    const div = document.createElement('div');
    div.className = 'rd-divider-h';
    return div;
  }

  private clearIconCleanups(): void {
    for (let i = 0; i < this.iconCleanups.length; i++) {
      this.iconCleanups[i]();
    }
    this.iconCleanups.length = 0;
  }

  private teardownCustomSlot(): void {
    if (this.customSlotCleanup) {
      this.customSlotCleanup();
      this.customSlotCleanup = null;
    }
    this.customSlotUpdate = null;
  }

  public destroy(): void {
    this.clearIconCleanups();
    this.teardownCustomSlot();
    if (this.headerEl) {
      this.headerEl.remove();
      this.headerEl = null;
    }
  }
}
