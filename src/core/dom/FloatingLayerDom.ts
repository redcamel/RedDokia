import { createSvgIconElement } from '../icons/svgRegistry';
import { syncTabListScrollIndicators } from '../tabScrollErgonomics';
import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
  RedDokiaTabRenderProps,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import type { FloatingWindowManager } from '../interactions/FloatingWindowManager';
import type { CustomTabSlotRegistration } from './GridGroupDom';
import {
  type CustomIconBridge,
  invokeDomSlotHandler,
  renderIconIntoDom,
  safeMoveElement,
  scrollActiveTabIntoView,
} from './domUtils';

const RESIZE_DIRECTIONS: FloatingResizeDirection[] = [
  'n',
  's',
  'e',
  'w',
  'nw',
  'ne',
  'sw',
  'se',
];

interface FloatingDomEntry {
  winId: string;
  winEl: HTMLDivElement;
  headerEl: HTMLDivElement;
  tabListEl: HTMLDivElement;
  tabElements: Map<string, HTMLDivElement>;
  actionsEl: HTMLDivElement;
  bodyEl: HTMLDivElement;
  resizeHandles: Map<FloatingResizeDirection, HTMLDivElement>;
  lastActiveViewId: string | null;
}

/**
 * Vanilla DOM renderer for Zero-Unmount Floating Windows (`.rd-floating-window`).
 *
 * @ko 그리드 상단에 떠 있는 Zero-Unmount 플로팅 창(`.rd-floating-window`)을 키 기반 DOM 캐싱으로 렌더링하는 컨트롤러입니다.
 */
export class FloatingLayerDom {
  private store: RedDokiaStore;
  private gridEl: HTMLElement;
  private floatingManager: FloatingWindowManager;
  private dragManager: DockDragManager;
  private getOrCreateViewHost: (viewId: string) => HTMLElement;
  private customIconBridge?: CustomIconBridge;

  private windowEntries: Map<string, FloatingDomEntry> = new Map();
  private iconCleanups: Array<() => void> = [];
  private tabSlotCleanups: Array<() => void> = [];

  public customTabSlots: Map<string, CustomTabSlotRegistration> = new Map();

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    floatingManager: FloatingWindowManager,
    dragManager: DockDragManager,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.store = store;
    this.gridEl = gridEl;
    this.floatingManager = floatingManager;
    this.dragManager = dragManager;
    this.getOrCreateViewHost = getOrCreateViewHost;
    this.customIconBridge = customIconBridge;
  }

  public sync(options?: { hasCustomRenderTab?: boolean }): void {
    this.clearIconCleanups();
    this.customTabSlots.clear();
    const hasCustomRenderTab = Boolean(options?.hasCustomRenderTab);
    const floatingGroups = this.store.layoutState.floatingGroups || [];
    const activeIds = new Set<string>();

    for (let i = 0; i < floatingGroups.length; i++) {
      const win = floatingGroups[i];
      activeIds.add(win.id);
      this.syncSingleWindow(win, hasCustomRenderTab);
    }

    for (const [id, entry] of this.windowEntries.entries()) {
      if (!activeIds.has(id)) {
        entry.winEl.remove();
        this.windowEntries.delete(id);
      }
    }
  }

  private syncSingleWindow(
    win: RedDokiaFloatingGroup,
    hasCustomRenderTab: boolean
  ): void {
    let entry = this.windowEntries.get(win.id);
    if (!entry) {
      const winEl = document.createElement('div');
      winEl.setAttribute('data-floating-id', win.id);
      winEl.setAttribute('role', 'dialog');
      const winId = win.id;
      winEl.addEventListener('pointerdown', (e) => {
        if ((e.target as HTMLElement).closest('button, input, .rd-tab')) {
          return;
        }
        this.floatingManager.bringFloatingWindowToFront(winId);
      });

      const headerEl = document.createElement('div');
      headerEl.className = 'rd-floating-header';

      const tabListEl = document.createElement('div');
      tabListEl.className = 'rd-tab-list rd-tablist-scroll';
      tabListEl.setAttribute('role', 'tablist');
      tabListEl.setAttribute('data-tab-list-group', winId);
      tabListEl.style.flex = '1';
      tabListEl.style.minWidth = '0';
      tabListEl.style.overflowX = 'auto';
      tabListEl.addEventListener(
        'scroll',
        () => syncTabListScrollIndicators(tabListEl),
        { passive: true }
      );
      tabListEl.addEventListener(
        'wheel',
        (e) => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            tabListEl.scrollLeft += e.deltaY;
            syncTabListScrollIndicators(tabListEl);
          }
        },
        { passive: true }
      );
      headerEl.appendChild(tabListEl);

      const actionsEl = document.createElement('div');
      actionsEl.className = 'rd-group-actions';
      headerEl.appendChild(actionsEl);

      const bodyEl = document.createElement('div');
      bodyEl.className = 'rd-floating-body';

      winEl.appendChild(headerEl);
      winEl.appendChild(bodyEl);

      const resizeHandles = new Map<FloatingResizeDirection, HTMLDivElement>();
      for (let i = 0; i < RESIZE_DIRECTIONS.length; i++) {
        const dir = RESIZE_DIRECTIONS[i];
        const hEl = document.createElement('div');
        hEl.className = `rd-floating-resize-handle rd-floating__resizer rd-floating__resizer--${dir} ${dir}`;
        if (dir === 'se') {
          const cornerEl = document.createElement('span');
          cornerEl.className = 'rd-floating__se-corner';
          hEl.appendChild(cornerEl);
        }
        hEl.addEventListener('pointerdown', (e) => {
          const curWin = (
            this.store.layoutState.floatingGroups || []
          ).find((fg) => fg.id === winId);
          if (curWin) {
            this.floatingManager.handleFloatingResizePointerDown(
              e,
              curWin,
              dir
            );
          }
        });
        resizeHandles.set(dir, hEl);
        winEl.appendChild(hEl);
      }

      this.gridEl.appendChild(winEl);
      entry = {
        winId,
        winEl,
        headerEl,
        tabListEl,
        tabElements: new Map(),
        actionsEl,
        bodyEl,
        resizeHandles,
        lastActiveViewId: null,
      };
      this.windowEntries.set(win.id, entry);
    }

    const localeStrings = this.store.getLocaleStrings();
    const viewsMap = this.store.getViewsMap();
    const activeVid = win.activeViewId || win.views[0] || '';
    const activeSpec = viewsMap.get(activeVid);
    const isFocused = this.store.layoutState.activeGroupId === win.id;

    entry.winEl.setAttribute(
      'aria-label',
      activeSpec?.title || `Floating panel ${win.id}`
    );
    entry.winEl.className = [
      'rd-floating-window',
      isFocused ? 'focused' : '',
      win.collapsed ? 'collapsed' : '',
      win.maximized ? 'maximized' : '',
    ]
      .filter(Boolean)
      .join(' ');
    entry.winEl.style.left = `${win.left}px`;
    entry.winEl.style.top = `${win.top}px`;
    entry.winEl.style.width = `${win.width}px`;
    entry.winEl.style.height = win.collapsed ? '40px' : `${win.height}px`;
    entry.winEl.style.zIndex = String(80 + (win.zOrder || 1));

    entry.headerEl.onpointerdown = (e) => {
      this.floatingManager.handleFloatingHeaderPointerDown(e, win);
    };
    entry.headerEl.ondblclick = () => {
      this.store.controller.toggleFloatingMaximize(win.id);
    };

    const existingGrip = entry.headerEl.querySelector('.rd-floating-grip-svg');
    if (!existingGrip) {
      const gripSvg = createSvgIconElement(
        'GripVertical',
        'rd-floating-grip-svg'
      );
      if (gripSvg) {
        entry.headerEl.insertBefore(gripSvg, entry.tabListEl);
      }
      const floatPill = document.createElement('span');
      floatPill.className = 'rd-mode-pill';
      floatPill.textContent = 'FLOAT';
      entry.headerEl.insertBefore(floatPill, entry.tabListEl);
    }

    let newlyActivatedTabEl: HTMLElement | null = null;
    const activeTabIdsInWin = new Set<string>();
    for (let idx = 0; idx < win.views.length; idx++) {
      const vid = win.views[idx];
      const spec = viewsMap.get(vid);
      if (!spec) continue;
      activeTabIdsInWin.add(vid);
      const isTabActive = activeVid === vid;
      const isClosable = spec.closable !== false && !spec.pinned;
      const isRenamingThis =
        this.store.renamingTab?.groupId === win.id &&
        this.store.renamingTab?.viewId === vid;

      let tabDiv = entry.tabElements.get(vid);
      if (!tabDiv) {
        tabDiv = document.createElement('div');
        entry.tabElements.set(vid, tabDiv);
      }
      tabDiv.setAttribute('role', 'tab');
      tabDiv.setAttribute('aria-selected', String(isTabActive));
      tabDiv.setAttribute('aria-controls', `rd-tabpanel-${vid}`);
      tabDiv.id = `rd-tab-${win.id}-${vid}`;
      tabDiv.tabIndex = isTabActive ? 0 : -1;
      tabDiv.setAttribute('data-tab-view-id', vid);
      tabDiv.className = [
        'rd-tab',
        isTabActive ? 'active' : '',
        spec.pinned ? 'pinned' : '',
        spec.preview ? 'preview' : '',
      ]
        .filter(Boolean)
        .join(' ');
      tabDiv.title = spec.title;

      const activateFloatingTab = () => {
        this.store.setLayoutState(
          (prev) => ({
            ...prev,
            activeGroupId: win.id,
            floatingGroups: (prev.floatingGroups || []).map((fg) =>
              fg.id === win.id ? { ...fg, activeViewId: vid } : fg
            ),
          }),
          { recordHistory: false }
        );
      };

      const closeFloatingTab = () => {
        this.store.requestCloseView(vid);
      };

      tabDiv.onpointerdown = (e) => {
        if (
          (e.target as HTMLElement).closest(
            '.rd-tab-close, .rd-tab__btn, input'
          )
        ) {
          return;
        }
        e.stopPropagation();
        if (!isTabActive || !isFocused) {
          activateFloatingTab();
        }
        this.dragManager.startDockDragSession(e, 'tab', vid, win.id);
      };

      tabDiv.onauxclick = (e) => {
        if (e.button === 1 && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeFloatingTab();
        }
      };

      tabDiv.ondblclick = (e) => {
        if (
          (e.target as HTMLElement).closest(
            '.rd-tab-close, .rd-tab__btn, input'
          )
        ) {
          return;
        }
        e.stopPropagation();
        if (spec.preview) {
          this.store.controller.promotePreviewView(vid);
          return;
        }
        if (spec.renamable) {
          this.store.renamingTab = {
            groupId: win.id,
            viewId: vid,
            value: spec.title,
          };
          this.store.notify();
        }
      };

      tabDiv.oncontextmenu = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.store.contextMenu = {
          x: e.clientX,
          y: e.clientY,
          viewId: vid,
          groupId: win.id,
        };
        this.store.notify();
      };

      tabDiv.onkeydown = (e) => {
        if (isRenamingThis) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          const step = e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + win.views.length) % win.views.length;
          const nextVid = win.views[nextIdx];
          this.store.setLayoutState(
            (prev) => ({
              ...prev,
              activeGroupId: win.id,
              floatingGroups: (prev.floatingGroups || []).map((fg) =>
                fg.id === win.id ? { ...fg, activeViewId: nextVid } : fg
              ),
            }),
            { recordHistory: false }
          );
        } else if (e.key === 'Delete' && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeFloatingTab();
        } else if (e.key === 'F2' && spec.renamable) {
          e.preventDefault();
          e.stopPropagation();
          this.store.renamingTab = {
            groupId: win.id,
            viewId: vid,
            value: spec.title,
          };
          this.store.notify();
        }
      };

      const tabPropsBase: Omit<RedDokiaTabRenderProps, 'defaultTab'> = {
        viewId: vid,
        viewSpec: spec,
        groupId: win.id,
        isActive: isTabActive,
        focused: isFocused,
        isPreview: Boolean(spec.preview),
        isRenaming: isRenamingThis,
        startRename: () => {
          this.store.renamingTab = {
            groupId: win.id,
            viewId: vid,
            value: spec.title,
          };
          this.store.notify();
        },
        activate: activateFloatingTab,
        close: closeFloatingTab,
        togglePin: () => this.store.controller.togglePinView(vid),
        controller: this.store.controller,
      };

      const existingInput = tabDiv.querySelector('.rd-tab-rename-input');
      const tabSlotFn =
        !hasCustomRenderTab &&
        typeof this.store.options.renderTab === 'function'
          ? (this.store.options.renderTab as any)
          : undefined;

      if (isRenamingThis && existingInput) {
        // Keep focus on active rename input
      } else if (hasCustomRenderTab && !isRenamingThis) {
        if (existingInput || tabDiv.hasAttribute('data-default-tab')) {
          tabDiv.innerHTML = '';
          tabDiv.removeAttribute('data-default-tab');
        }
        const slotKey = `${win.id}:${vid}`;
        this.customTabSlots.set(slotKey, {
          key: slotKey,
          hostEl: tabDiv,
          props: tabPropsBase,
        });
      } else if (tabSlotFn && !isRenamingThis) {
        tabDiv.innerHTML = '';
        tabDiv.removeAttribute('data-default-tab');
        const res = invokeDomSlotHandler(
          tabSlotFn,
          tabDiv,
          tabPropsBase,
          tabPropsBase
        );
        if (typeof res === 'function') {
          this.tabSlotCleanups.push(res);
        } else if (res && typeof res === 'object' && res.unmount) {
          this.tabSlotCleanups.push(res.unmount);
        }
      } else {
        tabDiv.innerHTML = '';
        tabDiv.setAttribute('data-default-tab', 'true');

        const iconCleanup = renderIconIntoDom(
          tabDiv,
          spec.icon,
          'rd-tab-svg-icon rd-tab__icon',
          this.customIconBridge
        );
        if (iconCleanup) this.iconCleanups.push(iconCleanup);

        if (isRenamingThis && this.store.renamingTab) {
          const input = document.createElement('input');
          input.type = 'text';
          input.className = 'rd-tab-rename-input rd-tab__rename-input';
          input.value = this.store.renamingTab.value;
          input.addEventListener('pointerdown', (e) => e.stopPropagation());
          input.addEventListener('click', (e) => e.stopPropagation());
          input.addEventListener('dblclick', (e) => e.stopPropagation());
          input.addEventListener('input', () => {
            if (this.store.renamingTab) {
              this.store.renamingTab.value = input.value;
            }
          });
          input.addEventListener('blur', () => {
            this.store.commitTabRename();
          });
          input.addEventListener('keydown', (e) => {
            e.stopPropagation();
            if (e.key === 'Enter') {
              e.preventDefault();
              this.store.commitTabRename();
            } else if (e.key === 'Escape') {
              e.preventDefault();
              this.store.renamingTab = null;
              this.store.notify();
            }
          });
          tabDiv.appendChild(input);
          setTimeout(() => {
            input.focus();
            input.select();
          }, 0);
        } else {
          const titleSpan = document.createElement('span');
          titleSpan.className = `rd-tab-title rd-tab__title${
            spec.preview ? ' rd-tab__title--preview' : ''
          }`;
          titleSpan.textContent = spec.title;
          tabDiv.appendChild(titleSpan);
        }

        if (spec.badge !== undefined && spec.badge !== '') {
          const badge = document.createElement('span');
          badge.className = 'rd-tab-badge';
          badge.textContent = String(spec.badge);
          tabDiv.appendChild(badge);
        }

        if (spec.pinned) {
          const pinBtn = document.createElement('button');
          pinBtn.type = 'button';
          pinBtn.className = 'rd-tab__btn rd-tab__btn--pin';
          pinBtn.title =
            localeStrings.pinnedTooltip || '고정됨 (클릭하여 고정 해제)';
          const pinSvg = createSvgIconElement(
            'Pin',
            'rd-icon-xs rd-tab-pin-svg'
          );
          if (pinSvg) pinBtn.appendChild(pinSvg);
          pinBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.store.controller.togglePinView(vid);
          });
          tabDiv.appendChild(pinBtn);
        } else if (spec.dirty) {
          if (isClosable) {
            const dirtyBtn = document.createElement('button');
            dirtyBtn.type = 'button';
            dirtyBtn.className = 'rd-tab-close rd-tab__btn rd-tab__btn--dirty';
            dirtyBtn.title =
              localeStrings.dirtyClosableTooltip ||
              '저장되지 않은 변경사항 (클릭하여 닫기)';
            const dot = document.createElement('span');
            dot.className = 'rd-tab-dirty-dot rd-tab__dirty-dot';
            dirtyBtn.appendChild(dot);
            const xSvg = createSvgIconElement('X', 'rd-tab__dirty-close-icon');
            if (xSvg) dirtyBtn.appendChild(xSvg);
            dirtyBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              closeFloatingTab();
            });
            tabDiv.appendChild(dirtyBtn);
          } else {
            const dot = document.createElement('span');
            dot.className = 'rd-tab-dirty-dot';
            tabDiv.appendChild(dot);
          }
        } else if (isClosable) {
          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.className = 'rd-tab-close rd-tab__btn rd-tab__btn--close';
          closeBtn.title = localeStrings.closeTabTooltip;
          const xSvg = createSvgIconElement('X', 'rd-tab-close-svg rd-icon-sm');
          if (xSvg) closeBtn.appendChild(xSvg);
          closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeFloatingTab();
          });
          tabDiv.appendChild(closeBtn);
        }
      }

      const currentChildAtIdx = entry.tabListEl.children[idx];
      if (currentChildAtIdx !== tabDiv) {
        entry.tabListEl.insertBefore(tabDiv, currentChildAtIdx || null);
      }
      if (isTabActive && entry.lastActiveViewId !== vid) {
        newlyActivatedTabEl = tabDiv;
      }
    }

    for (const [vid, cachedTabEl] of entry.tabElements.entries()) {
      if (!activeTabIdsInWin.has(vid)) {
        cachedTabEl.remove();
        entry.tabElements.delete(vid);
      }
    }

    if (newlyActivatedTabEl) {
      entry.lastActiveViewId = activeVid;
      scrollActiveTabIntoView(newlyActivatedTabEl);
    }
    syncTabListScrollIndicators(entry.tabListEl);

    // Header actions
    entry.actionsEl.innerHTML = '';

    // Pop-out button
    const popBtn = this.createActionBtn(
      'ExternalLink',
      win.views.length > 1
        ? localeStrings.popoutGroupWindow || 'Pop-out Group'
        : localeStrings.popoutWindow,
      localeStrings.popoutButton,
      () => {
        if (win.views.length > 1) {
          this.store.popoutGroup(win.id);
        } else if (activeVid) {
          this.store.popoutView(activeVid);
        }
      },
      'teal'
    );
    entry.actionsEl.appendChild(popBtn);

    // Re-dock button
    const dockBtn = this.createActionBtn(
      'Layout',
      win.views.length > 1
        ? localeStrings.redockGroupToGrid || 'Re-dock Group'
        : localeStrings.redockToGrid,
      localeStrings.dockButton,
      () => {
        if (win.views.length > 1) {
          this.store.redockFloatingGroup(win.id);
        } else if (activeVid) {
          this.store.redockFloatingView(activeVid);
        }
      },
      'accent'
    );
    entry.actionsEl.appendChild(dockBtn);

    // Collapse / Roll-up
    entry.actionsEl.appendChild(
      this.createActionBtn(
        win.collapsed ? 'ChevronDown' : 'ChevronUp',
        win.collapsed
          ? localeStrings.expandFloatingTooltip
          : localeStrings.rollupFloatingTooltip,
        undefined,
        () => this.store.controller.toggleFloatingCollapse(win.id)
      )
    );

    // Maximize / Restore
    entry.actionsEl.appendChild(
      this.createActionBtn(
        win.maximized ? 'Minimize2' : 'Maximize2',
        win.maximized
          ? localeStrings.restoreFloatingTooltip
          : localeStrings.maximizeFloatingTooltip,
        undefined,
        () => this.store.controller.toggleFloatingMaximize(win.id)
      )
    );

    // Body content + resize handles
    entry.bodyEl.style.display = win.collapsed ? 'none' : 'flex';
    entry.bodyEl.style.flexDirection = 'column';
    for (const hEl of entry.resizeHandles.values()) {
      hEl.style.display = win.collapsed ? 'none' : '';
      hEl.title =
        localeStrings.floatingResizeTooltip || '드래그하여 플로팅 창 크기 조절';
    }

    if (!win.collapsed && activeVid) {
      const hostEl = this.getOrCreateViewHost(activeVid);
      hostEl.style.display = 'flex';
      safeMoveElement(entry.bodyEl, hostEl);
    }
  }

  private createActionBtn(
    iconName: string,
    title: string,
    textLabel: string | undefined,
    onClick: () => void,
    pillTone?: 'teal' | 'accent'
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = textLabel
      ? `rd-tabbar__pill-btn rd-tabbar__pill-btn--${pillTone || 'accent'}`
      : 'rd-group-action-btn';
    btn.title = title;
    const svg = createSvgIconElement(iconName, 'rd-group-action-svg');
    if (svg) btn.appendChild(svg);
    if (textLabel) {
      const span = document.createElement('span');
      span.textContent = textLabel;
      btn.appendChild(span);
    }
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  private clearIconCleanups(): void {
    for (let i = 0; i < this.iconCleanups.length; i++) {
      this.iconCleanups[i]();
    }
    this.iconCleanups.length = 0;

    for (let i = 0; i < this.tabSlotCleanups.length; i++) {
      this.tabSlotCleanups[i]();
    }
    this.tabSlotCleanups.length = 0;
  }

  public destroy(): void {
    this.clearIconCleanups();
    for (const entry of this.windowEntries.values()) {
      entry.winEl.remove();
    }
    this.windowEntries.clear();
  }
}
