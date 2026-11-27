import { createSvgIconElement } from '../icons/svgRegistry';
import { syncTabListScrollIndicators } from '../tabScrollErgonomics';
import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import type { FloatingWindowManager } from '../interactions/FloatingWindowManager';
import {
  type CustomIconBridge,
  createGroupActionButton,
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
  #store: RedDokiaStore;
  #gridEl: HTMLElement;
  #floatingManager: FloatingWindowManager;
  #dragManager: DockDragManager;
  #getOrCreateViewHost: (viewId: string) => HTMLElement;
  #customIconBridge?: CustomIconBridge;

  #windowEntries: Map<string, FloatingDomEntry> = new Map();
  #activeIdsBuf: Set<string> = new Set();
  #activeTabIdsBuf: Set<string> = new Set();
  #pendingScrollCheckLists: HTMLElement[] = [];
  #iconCleanups: Array<() => void> = [];

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    floatingManager: FloatingWindowManager,
    dragManager: DockDragManager,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.#store = store;
    this.#gridEl = gridEl;
    this.#floatingManager = floatingManager;
    this.#dragManager = dragManager;
    this.#getOrCreateViewHost = getOrCreateViewHost;
    this.#customIconBridge = customIconBridge;
  }

  public sync(): void {
    this.#clearIconCleanups();
    const floatingGroups = this.#store.layoutState.floatingGroups || [];
    const activeIds = this.#activeIdsBuf;
    activeIds.clear();
    this.#pendingScrollCheckLists.length = 0;

    for (let i = 0; i < floatingGroups.length; i++) {
      const win = floatingGroups[i];
      activeIds.add(win.id);
      this.#syncSingleWindow(win);
    }

    for (const [id, entry] of this.#windowEntries) {
      if (!activeIds.has(id)) {
        entry.winEl.remove();
        this.#windowEntries.delete(id);
      }
    }

    for (let i = 0; i < this.#pendingScrollCheckLists.length; i++) {
      syncTabListScrollIndicators(this.#pendingScrollCheckLists[i]);
    }
    this.#pendingScrollCheckLists.length = 0;
  }

  #syncSingleWindow(win: RedDokiaFloatingGroup): void {
    const {
      id: winId,
      views,
      activeViewId,
      left,
      top,
      width,
      height,
      zOrder,
    } = win;
    let entry = this.#windowEntries.get(winId);
    if (!entry) {
      const winEl = document.createElement('div');
      winEl.setAttribute('data-floating-id', winId);
      winEl.setAttribute('role', 'dialog');
      winEl.addEventListener('pointerdown', (e) => {
        if ((e.target as HTMLElement).closest('button, input, .rd-tab')) {
          return;
        }
        this.#floatingManager.bringFloatingWindowToFront(winId);
      });

      const headerEl = document.createElement('div');
      headerEl.className = 'rd-floating-header';

      const tabListEl = document.createElement('div');
      tabListEl.className = 'rd-tab-list';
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
        hEl.className = `rd-floating-resize-handle ${dir}`;
        if (dir === 'se') {
          const cornerEl = document.createElement('span');
          cornerEl.className = 'rd-floating__se-corner';
          hEl.appendChild(cornerEl);
        }
        hEl.addEventListener('pointerdown', (e) => {
          const curWin = (
            this.#store.layoutState.floatingGroups || []
          ).find((fg) => fg.id === winId);
          if (curWin) {
            this.#floatingManager.handleFloatingResizePointerDown(
              e,
              curWin,
              dir
            );
          }
        });
        resizeHandles.set(dir, hEl);
        winEl.appendChild(hEl);
      }

      this.#gridEl.appendChild(winEl);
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
      this.#windowEntries.set(winId, entry);
    }

    const localeStrings = this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();
    const activeVid = activeViewId || views[0] || '';
    const activeSchema = viewsMap.get(activeVid);
    const isFocused = this.#store.layoutState.activeGroupId === winId;
    const { winEl, headerEl, tabListEl, tabElements, actionsEl, bodyEl, resizeHandles } =
      entry;

    const isEdgeOrigin = Boolean(win.originEdgeSlot);
    if (win.originEdgeSlot) {
      winEl.setAttribute('data-origin-edge-slot', win.originEdgeSlot);
    } else {
      winEl.removeAttribute('data-origin-edge-slot');
    }
    winEl.setAttribute(
      'aria-label',
      activeSchema?.title || `Floating panel ${winId}`
    );
    winEl.className = [
      'rd-floating-window',
      isEdgeOrigin ? 'rd-floating-window--edge' : '',
      isFocused ? 'focused' : '',
    ]
      .filter(Boolean)
      .join(' ');
    winEl.style.left = `${left}px`;
    winEl.style.top = `${top}px`;
    winEl.style.width = `${width}px`;
    winEl.style.height = `${height}px`;
    winEl.style.zIndex = String(80 + (zOrder || 1));

    headerEl.onpointerdown = (e) => {
      this.#floatingManager.handleFloatingHeaderPointerDown(e, win);
    };

    let newlyActivatedTabEl: HTMLElement | null = null;
    let hasClosableTab = false;
    const activeTabIdsInWin = this.#activeTabIdsBuf;
    activeTabIdsInWin.clear();
    for (let idx = 0; idx < views.length; idx++) {
      const vid = views[idx];
      const spec = viewsMap.get(vid);
      if (!spec) continue;
      activeTabIdsInWin.add(vid);
      const {
        title,
        icon,
        closable,
        pinned,
        badge,
        dirty,
      } = spec;
      const isTabActive = activeVid === vid;
      const isClosable =
        !pinned && (isEdgeOrigin ? closable === true : closable !== false);
      if (isClosable) hasClosableTab = true;

      let tabDiv = tabElements.get(vid);
      if (!tabDiv) {
        tabDiv = document.createElement('div');
        tabElements.set(vid, tabDiv);
      }
      tabDiv.setAttribute('role', 'tab');
      tabDiv.setAttribute('aria-selected', String(isTabActive));
      tabDiv.setAttribute('aria-controls', `rd-tabpanel-${vid}`);
      tabDiv.id = `rd-tab-${winId}-${vid}`;
      tabDiv.tabIndex = isTabActive ? 0 : -1;
      tabDiv.setAttribute('data-tab-view-id', vid);
      const isEdgeSingle = isEdgeOrigin && views.length === 1;
      tabDiv.className = [
        'rd-tab',
        isEdgeSingle ? 'edgebar-single' : '',
        isTabActive ? 'active' : '',
        pinned ? 'pinned' : '',
      ]
        .filter(Boolean)
        .join(' ');
      tabDiv.title = title;

      const activateFloatingTab = () => {
        this.#store.setLayoutState(
          (prev) => ({
            ...prev,
            activeGroupId: winId,
            floatingGroups: (prev.floatingGroups || []).map((fg) =>
              fg.id === winId ? { ...fg, activeViewId: vid } : fg
            ),
          })
        );
      };

      const closeFloatingTab = () => {
        this.#store.requestCloseView(vid);
      };

      tabDiv.onpointerdown = (e) => {
        if ((e.target as HTMLElement).closest('.rd-tab__btn')) {
          return;
        }
        if (isEdgeSingle) {
          if (!isTabActive || !isFocused) {
            activateFloatingTab();
          }
          return;
        }
        e.stopPropagation();
        if (!isTabActive || !isFocused) {
          activateFloatingTab();
        }
        this.#dragManager.startDockDragSession(
          e,
          isEdgeOrigin ? 'edge-item' : 'tab',
          vid,
          winId
        );
      };

      tabDiv.onauxclick = (e) => {
        if (e.button === 1 && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeFloatingTab();
        }
      };

      tabDiv.ondblclick = null;

      tabDiv.oncontextmenu = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.#store.contextMenu = {
          x: e.clientX,
          y: e.clientY,
          viewId: vid,
          groupId: winId,
        };
        this.#store.notify();
      };

      tabDiv.onkeydown = (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          const step = e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + views.length) % views.length;
          const nextVid = views[nextIdx];
          this.#store.setLayoutState(
            (prev) => ({
              ...prev,
              activeGroupId: winId,
              floatingGroups: (prev.floatingGroups || []).map((fg) =>
                fg.id === winId ? { ...fg, activeViewId: nextVid } : fg
              ),
            })
          );
        } else if (e.key === 'Delete' && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeFloatingTab();
        }
      };

      tabDiv.innerHTML = '';

      const iconCleanup = renderIconIntoDom(
        tabDiv,
        icon,
        'rd-tab__icon',
        this.#customIconBridge
      );
      if (iconCleanup) this.#iconCleanups.push(iconCleanup);

      const titleSpan = document.createElement('span');
      titleSpan.className = 'rd-tab__title';
      titleSpan.textContent = title;
      tabDiv.appendChild(titleSpan);

      if (badge !== undefined && badge !== '') {
        const badgeEl = document.createElement('span');
        badgeEl.className = 'rd-tab-badge';
        badgeEl.textContent = String(badge);
        tabDiv.appendChild(badgeEl);
      }

      if (pinned) {
        const pinBtn = document.createElement('button');
        pinBtn.type = 'button';
        pinBtn.className = 'rd-tab__btn rd-tab__btn--pin';
        pinBtn.title =
          localeStrings.pinnedTooltip;
        const pinSvg = createSvgIconElement(
          'Pin',
          'rd-icon-xs rd-tab-pin-svg'
        );
        if (pinSvg) pinBtn.appendChild(pinSvg);
        pinBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.#store.controller.togglePinView(vid);
        });
        tabDiv.appendChild(pinBtn);
      } else if (dirty) {
        if (isClosable) {
          const dirtyBtn = document.createElement('button');
          dirtyBtn.type = 'button';
          dirtyBtn.className = 'rd-tab__btn rd-tab__btn--dirty';
          dirtyBtn.title =
            localeStrings.dirtyClosableTooltip;
          const dot = document.createElement('span');
          dot.className = 'rd-tab__dirty-dot';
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
          dot.className = 'rd-tab__dirty-dot';
          tabDiv.appendChild(dot);
        }
      } else if (isClosable) {
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'rd-tab__btn rd-tab__btn--close';
        closeBtn.title = localeStrings.closeTabTooltip;
        const xSvg = createSvgIconElement('X', 'rd-icon-sm');
        if (xSvg) closeBtn.appendChild(xSvg);
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeFloatingTab();
        });
        tabDiv.appendChild(closeBtn);
      }

      const currentChildAtIdx = tabListEl.children[idx];
      if (currentChildAtIdx !== tabDiv) {
        tabListEl.insertBefore(tabDiv, currentChildAtIdx || null);
      }
      if (isTabActive && entry.lastActiveViewId !== vid) {
        newlyActivatedTabEl = tabDiv;
      }
    }

    for (const [vid, cachedTabEl] of tabElements.entries()) {
      if (!activeTabIdsInWin.has(vid)) {
        cachedTabEl.remove();
        tabElements.delete(vid);
      }
    }

    if (newlyActivatedTabEl) {
      entry.lastActiveViewId = activeVid;
      scrollActiveTabIntoView(newlyActivatedTabEl);
    }
    this.#pendingScrollCheckLists.push(tabListEl);

    // Header actions: Dock Back (EdgeBar origin), Pop-out, Close (when closable)
    actionsEl.innerHTML = '';

    // 1. Dock back to originating EdgeBar slot (only for EdgeBar-origin floating windows)
    if (win.originEdgeSlot) {
      actionsEl.appendChild(
        createGroupActionButton(
          'ArrowRightToLine',
          localeStrings.redockToMainWindow,
          () => {
            this.#store.controller.redockFloatingGroup(winId);
          }
        )
      );
    }

    // 2. Pop-out button
    actionsEl.appendChild(
      createGroupActionButton(
        'ExternalLink',
        views.length > 1
          ? localeStrings.popoutGroupWindow || 'Pop-out Group'
          : localeStrings.popoutWindow,
        () => {
          if (views.length > 1) {
            this.#store.popoutGroup(winId);
          } else if (activeVid) {
            this.#store.popoutView(activeVid);
          }
        }
      )
    );

    // 2. Close floating window (only when at least one tab is closable & unpinned)
    if (hasClosableTab) {
      actionsEl.appendChild(
        createGroupActionButton(
          'X',
          localeStrings.closeTabTooltip,
          () => {
            const toClose = [...views];
            for (let i = 0; i < toClose.length; i++) {
              this.#store.requestCloseView(toClose[i]);
            }
          }
        )
      );
    }

    // Body content + resize handles
    bodyEl.style.display = 'flex';
    bodyEl.style.flexDirection = 'column';
    for (const hEl of resizeHandles.values()) {
      hEl.style.display = '';
      hEl.title =
        localeStrings.floatingResizeTooltip;
    }

    if (activeVid) {
      const hostEl = this.#getOrCreateViewHost(activeVid);
      hostEl.style.display = 'flex';
      safeMoveElement(bodyEl, hostEl);
    }
  }

  #clearIconCleanups(): void {
    for (let i = 0; i < this.#iconCleanups.length; i++) {
      this.#iconCleanups[i]();
    }
    this.#iconCleanups.length = 0;
  }

  public destroy(): void {
    this.#clearIconCleanups();
    for (const entry of this.#windowEntries.values()) {
      entry.winEl.remove();
    }
    this.#windowEntries.clear();
  }
}
