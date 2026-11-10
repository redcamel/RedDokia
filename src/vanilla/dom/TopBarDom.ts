import { createSvgIconElement } from '../../core/icons/svgRegistry';
import {
  findGroupOfViewInTree,
  type RedDokiaStore,
} from '../RedDokiaStore';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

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
    hasReactCustomRightSlot: boolean,
    onFocusPaletteInput: () => void,
    onCustomSlotHostChange?: () => void
  ): void {
    this.clearIconCleanups();
    const showTopBar = this.store.options.showTopBar ?? true;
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
      this.leftClusterEl.className = 'rd-topbar-left';
      this.headerEl.appendChild(this.leftClusterEl);

      this.rightClusterEl = document.createElement('div');
      this.rightClusterEl.className = 'rd-topbar-right';
      this.headerEl.appendChild(this.rightClusterEl);

      this.rootEl.insertBefore(this.headerEl, this.rootEl.firstChild);
    }

    const localeStrings = this.store.getLocaleStrings();
    const views = this.store.getNormalizedViewsList();
    const themes = this.store.getThemes();
    const presets = this.store.options.presets;
    const edgeGroups = this.store.getEdgeGroups();
    const activeTopMenu = this.store.activeTopMenu;

    if (this.leftClusterEl) {
      this.leftClusterEl.innerHTML = '';

      const logo = document.createElement('div');
      logo.className = 'rd-brand-logo';
      logo.textContent = this.store.options.logoText ?? 'RD';
      this.leftClusterEl.appendChild(logo);

      const titleSpan = document.createElement('span');
      titleSpan.className = 'rd-brand-title';
      titleSpan.textContent = this.store.options.title ?? 'RedDokia';
      this.leftClusterEl.appendChild(titleSpan);

      const menuNav = document.createElement('nav');
      menuNav.className = 'rd-menubar';
      menuNav.addEventListener('pointerdown', (e) => e.stopPropagation());

      // 1. View menu
      menuNav.appendChild(
        this.buildDropdownMenu('view', localeStrings.menuView, activeTopMenu, (dropEl) => {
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
            btn.className = 'rd-context-item';
            const lbl = document.createElement('span');
            lbl.className = 'rd-context-item-label';
            const checkSvg = createSvgIconElement(
              'Check',
              `rd-context-svg-icon${isOpen ? ' active' : ' muted'}`
            );
            if (checkSvg) lbl.appendChild(checkSvg);
            const cleanup = renderIconIntoDom(
              lbl,
              v.icon,
              'rd-context-svg-icon',
              this.customIconBridge
            );
            if (cleanup) this.iconCleanups.push(cleanup);
            const txt = document.createElement('span');
            txt.textContent = v.title;
            lbl.appendChild(txt);
            btn.appendChild(lbl);

            const roleKbd = document.createElement('span');
            roleKbd.className = 'rd-kbd';
            roleKbd.textContent = isFloating
              ? 'float'
              : v.defaultRole || 'doc';
            btn.appendChild(roleKbd);

            btn.addEventListener('click', () => {
              this.store.controller.openView(v.id);
              this.store.activeTopMenu = null;
              this.store.notify();
            });
            dropEl.appendChild(btn);
          }

          dropEl.appendChild(this.createDivider());
          dropEl.appendChild(
            this.createMenuItem(
              localeStrings.floatWindow,
              'AppWindow',
              'Alt+F',
              () => {
                const activeId = this.store.getActiveViewId();
                if (activeId) this.store.floatView(activeId);
                this.store.activeTopMenu = null;
                this.store.notify();
              }
            )
          );
          dropEl.appendChild(
            this.createMenuItem(
              localeStrings.popoutWindow,
              'ExternalLink',
              'Pop',
              () => {
                const activeId = this.store.getActiveViewId();
                if (activeId) this.store.popoutView(activeId);
                this.store.activeTopMenu = null;
                this.store.notify();
              }
            )
          );
        })
      );

      // 2. Layout menu
      menuNav.appendChild(
        this.buildDropdownMenu(
          'layout',
          localeStrings.menuLayout,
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
                localeStrings.undoLayout,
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
                localeStrings.redoLayout,
                'Redo2',
                'Alt+Y',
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
                localeStrings.splitRight,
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
                localeStrings.splitDown,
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
                '분할 비율 균등화 (Equalize Splits)',
                'Sliders',
                undefined,
                () => {
                  this.store.equalizeMainGridSplits();
                  this.store.activeTopMenu = null;
                  this.store.notify();
                }
              )
            );
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.toggleZenMode,
                'Maximize2',
                'Alt+M',
                () => {
                  this.store.toggleMaximizeGroup();
                  this.store.activeTopMenu = null;
                  this.store.notify();
                }
              )
            );
            dropEl.appendChild(this.createDivider());
            dropEl.appendChild(
              this.createMenuItem(
                '레이아웃 JSON 클립보드 복사 (Export JSON)',
                'Code2',
                undefined,
                () => {
                  const json = this.store.controller.exportLayoutJson();
                  if (
                    typeof navigator !== 'undefined' &&
                    navigator.clipboard
                  ) {
                    navigator.clipboard.writeText(json).catch(() => {});
                  }
                  this.store.triggerToast(
                    '레이아웃 JSON이 클립보드에 복사되었습니다.'
                  );
                  this.store.activeTopMenu = null;
                  this.store.notify();
                }
              )
            );
            dropEl.appendChild(
              this.createMenuItem(
                localeStrings.resetLayout,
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

      // 3. Theme menu
      menuNav.appendChild(
        this.buildDropdownMenu(
          'theme',
          'Theme',
          activeTopMenu,
          (dropEl) => {
            for (let i = 0; i < themes.length; i++) {
              const t = themes[i];
              dropEl.appendChild(
                this.createMenuItem(
                  t.label,
                  'Palette',
                  this.store.layoutState.themeId === t.id ? '✓' : undefined,
                  () => {
                    this.store.controller.setTheme(t.id);
                    this.store.activeTopMenu = null;
                    this.store.notify();
                  }
                )
              );
            }
          }
        )
      );

      this.leftClusterEl.appendChild(menuNav);
    }

    if (this.rightClusterEl) {
      if (hasReactCustomRightSlot || this.store.options.mountTopBarRight) {
        if (!this.customRightSlotEl) {
          this.rightClusterEl.innerHTML = '';
          this.customRightSlotEl = document.createElement('div');
          this.customRightSlotEl.className = 'rd-topbar-right';
          this.rightClusterEl.appendChild(this.customRightSlotEl);
          if (this.store.options.mountTopBarRight) {
            const res = this.store.options.mountTopBarRight(
              this.customRightSlotEl,
              this.store.controller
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
      } else {
        if (this.customRightSlotEl) {
          this.teardownCustomSlot();
          this.customRightSlotEl = null;
          onCustomSlotHostChange?.();
        }
        this.rightClusterEl.innerHTML = '';

        // Undo / Redo quick buttons
        const undoBtn = this.createTopBtn(
          '',
          'Undo2',
          localeStrings.undoTooltip || `${localeStrings.undoLayout} (Alt+Z)`,
          () => this.store.controller.undoLayout()
        );
        undoBtn.disabled = !this.store.controller.canUndo();
        undoBtn.style.opacity = undoBtn.disabled ? '0.4' : '1';
        this.rightClusterEl.appendChild(undoBtn);

        const redoBtn = this.createTopBtn(
          '',
          'Redo2',
          localeStrings.redoTooltip || `${localeStrings.redoLayout} (Alt+Y)`,
          () => this.store.controller.redoLayout()
        );
        redoBtn.disabled = !this.store.controller.canRedo();
        redoBtn.style.opacity = redoBtn.disabled ? '0.4' : '1';
        this.rightClusterEl.appendChild(redoBtn);

        // Command palette trigger
        const cmdBtn = this.createTopBtn(
          localeStrings.searchCommandPlaceholder,
          'Search',
          `${localeStrings.searchCommandPlaceholder} (Ctrl+K)`,
          () => {
            this.store.commandPaletteOpen = true;
            this.store.commandQuery = '';
            this.store.commandIndex = 0;
            this.store.notify();
            onFocusPaletteInput();
          }
        );
        const kbd = document.createElement('span');
        kbd.className = 'rd-kbd';
        kbd.style.marginLeft = '4px';
        kbd.textContent = 'Ctrl+K';
        cmdBtn.appendChild(kbd);
        this.rightClusterEl.appendChild(cmdBtn);

        // Preset select
        if (presets && presets.length > 0) {
          const sel = document.createElement('select');
          sel.className = 'rd-top-select';
          sel.value = this.store.activePresetId || '';
          const defaultOpt = document.createElement('option');
          defaultOpt.value = '';
          defaultOpt.disabled = true;
          defaultOpt.textContent = 'Presets...';
          sel.appendChild(defaultOpt);
          for (let i = 0; i < presets.length; i++) {
            const p = presets[i];
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = p.label;
            sel.appendChild(opt);
          }
          sel.value = this.store.activePresetId || '';
          sel.addEventListener('change', () => {
            if (sel.value) {
              this.store.applyPreset(sel.value);
            }
          });
          this.rightClusterEl.appendChild(sel);
        }

        // Theme select
        const themeSel = document.createElement('select');
        themeSel.className = 'rd-top-select';
        for (let i = 0; i < themes.length; i++) {
          const t = themes[i];
          const opt = document.createElement('option');
          opt.value = t.id;
          opt.textContent = t.label;
          themeSel.appendChild(opt);
        }
        themeSel.value = this.store.layoutState.themeId;
        themeSel.addEventListener('change', () => {
          this.store.controller.setTheme(themeSel.value);
        });
        this.rightClusterEl.appendChild(themeSel);

        // Quick panel toggles
        const leftOpen = Boolean(
          (edgeGroups.leftTop && !edgeGroups.leftTop.collapsed) ||
            (edgeGroups.leftBottom && !edgeGroups.leftBottom.collapsed)
        );
        const bottomOpen = Boolean(
          edgeGroups.bottom && !edgeGroups.bottom.collapsed
        );
        const rightOpen = Boolean(
          (edgeGroups.rightTop && !edgeGroups.rightTop.collapsed) ||
            (edgeGroups.rightBottom && !edgeGroups.rightBottom.collapsed)
        );

        const leftBtn = this.createTopBtn(
          'Left',
          'PanelLeft',
          'Ctrl+B',
          () => this.store.toggleSidePanel('left'),
          leftOpen
        );
        const bottomBtn = this.createTopBtn(
          'Bottom',
          'PanelBottom',
          'Ctrl+J',
          () => this.store.toggleSidePanel('bottom'),
          bottomOpen
        );
        const rightBtn = this.createTopBtn(
          'Right',
          'PanelRight',
          '',
          () => this.store.toggleSidePanel('right'),
          rightOpen
        );
        const equalBtn = this.createTopBtn(
          'Equal',
          'Sliders',
          '분할 비율 균등화 (Equalize Splits)',
          () => this.store.equalizeMainGridSplits()
        );
        const resetBtn = this.createTopBtn(
          'Reset',
          'RotateCcw',
          localeStrings.resetLayoutTooltip || localeStrings.resetLayout,
          () => this.store.resetLayout()
        );

        this.rightClusterEl.appendChild(leftBtn);
        this.rightClusterEl.appendChild(bottomBtn);
        this.rightClusterEl.appendChild(rightBtn);
        this.rightClusterEl.appendChild(equalBtn);
        this.rightClusterEl.appendChild(resetBtn);
      }
    }
  }

  private buildDropdownMenu(
    id: 'view' | 'layout' | 'theme',
    label: string,
    activeTopMenu: 'view' | 'layout' | 'theme' | null,
    populate: (dropEl: HTMLDivElement) => void
  ): HTMLDivElement {
    const wrap = document.createElement('div');
    wrap.className = 'rd-menu-item-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rd-menu-trigger${activeTopMenu === id ? ' active' : ''}`;
    btn.textContent = label;
    btn.addEventListener('click', () => {
      this.store.activeTopMenu =
        this.store.activeTopMenu === id ? null : id;
      this.store.notify();
    });
    wrap.appendChild(btn);

    if (activeTopMenu === id) {
      const drop = document.createElement('div');
      drop.className = 'rd-menu-dropdown';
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
    btn.className = `rd-context-item${danger ? ' danger' : ''}`;
    if (disabled) btn.disabled = true;

    const lbl = document.createElement('span');
    lbl.className = 'rd-context-item-label';
    if (typeof iconName === 'string') {
      const svg = createSvgIconElement(iconName, 'rd-context-svg-icon');
      if (svg) lbl.appendChild(svg);
    } else if (iconName) {
      const cleanup = renderIconIntoDom(
        lbl,
        iconName,
        'rd-context-svg-icon',
        this.customIconBridge
      );
      if (cleanup) this.iconCleanups.push(cleanup);
    }
    const span = document.createElement('span');
    span.textContent = label;
    lbl.appendChild(span);
    btn.appendChild(lbl);

    if (shortcut) {
      const kbd = document.createElement('span');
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
    div.className = 'rd-context-divider';
    return div;
  }

  private createTopBtn(
    label: string,
    iconName: string,
    title: string,
    onClick: () => void,
    active = false
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rd-top-btn${active ? ' active' : ''}`;
    if (title) btn.title = title;
    const svg = createSvgIconElement(iconName, 'rd-top-svg-icon');
    if (svg) btn.appendChild(svg);
    if (label) {
      const span = document.createElement('span');
      span.textContent = label;
      btn.appendChild(span);
    }
    btn.addEventListener('click', onClick);
    return btn;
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
