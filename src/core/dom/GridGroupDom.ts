import { createSvgIconElement } from '../icons/svgRegistry';
import { syncTabListScrollIndicators } from '../tabScrollErgonomics';
import type {
  GroupGeometry,
  RedDokiaGroupHeaderRenderProps,
  RedDokiaTabRenderProps,
  SolvedGeometry,
} from '../types';
import {
  activateViewInGroupInTree,
  type RedDokiaStore,
  setGroupCollapsedInTree,
} from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import type { DrawerResizeManager } from '../interactions/DrawerResizeManager';
import {
  type CustomIconBridge,
  invokeDomSlotHandler,
  renderIconIntoDom,
  safeMoveElement,
  scrollActiveTabIntoView,
} from './domUtils';

export interface CustomTabSlotRegistration {
  key: string;
  hostEl: HTMLElement;
  props: Omit<RedDokiaTabRenderProps, 'defaultTab'>;
}

export interface CustomGroupHeaderSlotRegistration {
  groupId: string;
  hostEl: HTMLElement;
  props: RedDokiaGroupHeaderRenderProps;
}

interface GroupDomEntry {
  groupId: string;
  sectionEl: HTMLElement;
  headerEl: HTMLDivElement;
  tabListEl: HTMLDivElement;
  tabElements: Map<string, HTMLDivElement>;
  actionsWrapEl: HTMLDivElement;
  customHeaderSlotEl: HTMLSpanElement | null;
  customHeaderCleanup: (() => void) | null;
  customHeaderUpdate: ((props: RedDokiaGroupHeaderRenderProps) => void) | null;
  bodyEl: HTMLDivElement;
  emptyContentsEl: HTMLDivElement | null;
  customEmptyCleanup: (() => void) | null;
  customEmptyUpdate: ((ctrl: RedDokiaStore['controller']) => void) | null;
  drawerHandleEl: HTMLDivElement | null;
  lastActiveViewId: string | null;
}

/**
 * Vanilla DOM renderer for docked & slide-over drawer groups (`.rd-group`).
 * Uses keyed DOM caching and `safeMoveElement` to reparent persistent view hosts without unmounting.
 *
 * @ko 도킹 그리드 및 슬라이드 오버 드로어 그룹(`.rd-group`)을 키 기반 DOM 캐싱으로 렌더링하고, `safeMoveElement`를 통해 영구 뷰 호스트 컨테이너를 언마운트 없이 이동시키는 컨트롤러입니다.
 */
export class GridGroupDom {
  #store: RedDokiaStore;
  #gridEl: HTMLElement;
  #dragManager: DockDragManager;
  #drawerResizeManager: DrawerResizeManager;
  #getOrCreateViewHost: (viewId: string) => HTMLElement;
  #customIconBridge?: CustomIconBridge;

  #groupEntries: Map<string, GroupDomEntry> = new Map();
  #overflowDropdownGroupId: string | null = null;
  #iconCleanups: Array<() => void> = [];
  #tabSlotCleanups: Array<() => void> = [];

  public customTabSlots: Map<string, CustomTabSlotRegistration> = new Map();
  public customHeaderSlots: Map<string, CustomGroupHeaderSlotRegistration> =
    new Map();
  public customEmptyContentsSlots: Map<string, HTMLElement> = new Map();

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    dragManager: DockDragManager,
    drawerResizeManager: DrawerResizeManager,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.#store = store;
    this.#gridEl = gridEl;
    this.#dragManager = dragManager;
    this.#drawerResizeManager = drawerResizeManager;
    this.#getOrCreateViewHost = getOrCreateViewHost;
    this.#customIconBridge = customIconBridge;
  }

  public closeOverflowDropdown(): void {
    if (this.#overflowDropdownGroupId !== null) {
      this.#overflowDropdownGroupId = null;
      this.#store.notify();
    }
  }

  public sync(
    geometry: SolvedGeometry,
    options: {
      hasCustomRenderTab: boolean;
      hasCustomRenderGroupHeaderActions: boolean;
      hasCustomRenderEmptyContents: boolean;
    }
  ): void {
    this.#clearTransientCleanups();
    this.customTabSlots.clear();
    this.customHeaderSlots.clear();
    this.customEmptyContentsSlots.clear();

    const visibleGroupIds = new Set<string>();
    const entries = Object.entries(geometry.groupRects);

    for (let i = 0; i < entries.length; i++) {
      const [groupId, gRect] = entries[i];
      if (gRect.collapsed) continue;
      visibleGroupIds.add(groupId);
      this.#syncSingleGroup(groupId, gRect, options);
    }

    for (const [gid, entry] of this.#groupEntries.entries()) {
      if (!visibleGroupIds.has(gid)) {
        this.#cleanupGroupEntry(entry);
        entry.sectionEl.remove();
        this.#groupEntries.delete(gid);
      }
    }
  }

  #syncSingleGroup(
    groupId: string,
    gRect: GroupGeometry,
    options: {
      hasCustomRenderTab: boolean;
      hasCustomRenderGroupHeaderActions: boolean;
      hasCustomRenderEmptyContents: boolean;
    }
  ): void {
    let entry = this.#groupEntries.get(groupId);
    if (!entry) {
      const sectionEl = document.createElement('section');
      sectionEl.setAttribute('data-group-id', groupId);
      sectionEl.style.position = 'absolute';
      sectionEl.style.display = 'flex';
      sectionEl.style.flexDirection = 'column';
      sectionEl.style.overflow = 'hidden';
      sectionEl.style.boxSizing = 'border-box';
      sectionEl.addEventListener('pointerdown', (e) => {
        if ((e.target as HTMLElement).closest('button, input, .rd-tab')) {
          return;
        }
        this.#store.activateGroup(groupId);
      });

      const headerEl = document.createElement('div');
      headerEl.className = 'rd-group-header';
      headerEl.style.display = 'flex';
      headerEl.style.alignItems = 'center';
      headerEl.style.flexShrink = '0';

      const tabListEl = document.createElement('div');
      tabListEl.className = 'rd-tab-list';
      tabListEl.style.display = 'flex';
      tabListEl.style.alignItems = 'center';
      tabListEl.style.flex = '1 1 0%';
      tabListEl.style.minWidth = '0';
      tabListEl.style.overflowX = 'auto';
      tabListEl.setAttribute('role', 'tablist');
      tabListEl.setAttribute('data-tab-list-group', groupId);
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

      const actionsWrapEl = document.createElement('div');
      actionsWrapEl.className = 'rd-group-actions';
      actionsWrapEl.style.display = 'flex';
      actionsWrapEl.style.alignItems = 'center';
      actionsWrapEl.style.flexShrink = '0';
      headerEl.appendChild(actionsWrapEl);

      const bodyEl = document.createElement('div');
      bodyEl.className = 'rd-group-body';
      bodyEl.style.flex = '1 1 0%';
      bodyEl.style.minWidth = '0';
      bodyEl.style.minHeight = '0';
      bodyEl.style.position = 'relative';
      bodyEl.style.overflow = 'hidden';
      bodyEl.style.display = 'flex';
      bodyEl.style.flexDirection = 'column';

      sectionEl.appendChild(headerEl);
      sectionEl.appendChild(bodyEl);
      this.#gridEl.appendChild(sectionEl);

      entry = {
        groupId,
        sectionEl,
        headerEl,
        tabListEl,
        tabElements: new Map(),
        actionsWrapEl,
        customHeaderSlotEl: null,
        customHeaderCleanup: null,
        customHeaderUpdate: null,
        bodyEl,
        emptyContentsEl: null,
        customEmptyCleanup: null,
        customEmptyUpdate: null,
        drawerHandleEl: null,
        lastActiveViewId: null,
      };
      this.#groupEntries.set(groupId, entry);
    }

    const { top, left, width, height, drawer, node } = gRect;
    const {
      locked,
      showHeader: rawShowHeader,
      edgeBar,
      drawer: nodeDrawer,
      views,
      activeViewId: activeVid,
      edgeSlot,
    } = node;
    const { activeGroupId, maximizedGroupId } = this.#store.layoutState;
    const isFocused = activeGroupId === groupId;
    const isMaximized = maximizedGroupId === groupId;
    const isLocked = Boolean(locked);
    const isDrawer = Boolean(drawer);
    const showHeader = rawShowHeader !== false;

    const localeStrings = this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();
    const isEdgeBarGroup = Boolean(edgeBar || nodeDrawer) || isDrawer;
    const {
      hasCustomRenderTab,
      hasCustomRenderGroupHeaderActions,
      hasCustomRenderEmptyContents,
    } = options;

    entry.sectionEl.setAttribute('aria-label', `Panel group ${groupId}`);
    entry.sectionEl.className = [
      'rd-group',
      isFocused ? 'focused' : '',
      isDrawer ? 'drawer-overlay' : '',
      isEdgeBarGroup ? 'edgebar-group' : '',
      isLocked ? 'locked' : '',
    ]
      .filter(Boolean)
      .join(' ');
    entry.sectionEl.style.top = `${top}px`;
    entry.sectionEl.style.left = `${left}px`;
    entry.sectionEl.style.width = `${width}px`;
    entry.sectionEl.style.height = `${height}px`;
    entry.sectionEl.style.zIndex = isDrawer ? '75' : isFocused ? '2' : '1';
    entry.headerEl.style.display = showHeader ? 'flex' : 'none';

    entry.headerEl.ondblclick = (e) => {
      const targetEl = e.target as HTMLElement;
      if (targetEl.closest('button, input, .rd-group-actions')) return;
      if (!isEdgeBarGroup && targetEl.closest('.rd-tab')) return;
      this.#store.toggleMaximizeGroup(groupId);
    };

    entry.headerEl.oncontextmenu = isEdgeBarGroup
      ? (e) => {
          if (
            (e.target as HTMLElement).closest(
              'button, input, .rd-group-actions'
            )
          ) {
            return;
          }
          const targetVid = activeVid || views[0];
          if (!targetVid) return;
          e.preventDefault();
          e.stopPropagation();
          this.#store.contextMenu = {
            x: e.clientX,
            y: e.clientY,
            viewId: targetVid,
            groupId,
          };
          this.#store.notify();
        }
      : null;

    entry.headerEl.onpointerdown = isEdgeBarGroup
      ? (e) => {
          if (
            (e.target as HTMLElement).closest(
              'button, input, .rd-group-actions, .rd-tab'
            )
          ) {
            return;
          }
          const targetVid = activeVid || views[0];
          if (!targetVid) return;
          if (!isFocused) {
            this.#store.activateGroup(groupId);
          }
          if (!isLocked) {
            this.#dragManager.startDockDragSession(
              e,
              'edge-item',
              targetVid,
              groupId
            );
          }
        }
      : null;

    // Rebuild tab list & group drag handle + mode pills
    const existingGrip = entry.headerEl.querySelector('.rd-group-drag-grip');
    if (existingGrip) existingGrip.remove();
    const existingPills = entry.headerEl.querySelectorAll('.rd-mode-pill');
    for (let i = 0; i < existingPills.length; i++) {
      existingPills[i].remove();
    }

    if (!isLocked && !isEdgeBarGroup && views.length > 0) {
      const gripBtn = document.createElement('button');
      gripBtn.type = 'button';
      gripBtn.className = 'rd-group-drag-grip';
      gripBtn.title = localeStrings.groupDragTooltip;
      const gripSvg = createSvgIconElement('GripVertical', 'rd-group-grip-svg');
      if (gripSvg) gripBtn.appendChild(gripSvg);
      gripBtn.ondragstart = (e) => e.preventDefault();
      gripBtn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const leadView = activeVid || views[0];
        if (leadView) {
          this.#dragManager.startDockDragSession(e, 'group', leadView, groupId);
        }
      });
      entry.headerEl.insertBefore(gripBtn, entry.tabListEl);
    }

    if (isDrawer) {
      const drawerPill = document.createElement('span');
      drawerPill.className = 'rd-mode-pill';
      drawerPill.textContent = 'DRAWER';
      entry.headerEl.insertBefore(drawerPill, entry.tabListEl);
    }

    if (isLocked) {
      const lockedPill = document.createElement('span');
      lockedPill.className = 'rd-mode-pill rd-mode-pill--locked';
      lockedPill.title =
        localeStrings.lockedGroupTooltip ||
        '외부 탭 드롭 잠금 활성화됨 (Locked Group)';
      const lockSvg = createSvgIconElement('Lock', 'rd-icon-xs');
      if (lockSvg) lockedPill.appendChild(lockSvg);
      const lockTxt = document.createElement('span');
      lockTxt.textContent = 'LOCKED';
      lockedPill.appendChild(lockTxt);
      entry.headerEl.insertBefore(lockedPill, entry.tabListEl);
    }

    let newlyActivatedTabEl: HTMLElement | null = null;
    const activeTabIdsInGroup = new Set<string>();
    const headerViews = isEdgeBarGroup
      ? activeVid
        ? [activeVid]
        : views.slice(0, 1)
      : views;

    for (let idx = 0; idx < headerViews.length; idx++) {
      const vid = headerViews[idx];
      const viewSpec = viewsMap.get(vid);
      if (!viewSpec) continue;
      activeTabIdsInGroup.add(vid);
      const {
        title: specTitle,
        pinned,
        closable,
        preview,
        renamable,
      } = viewSpec;

      const isActive = activeVid === vid;
      const isClosable =
        !pinned &&
        (isEdgeBarGroup ? closable === true : closable !== false);
      const isRenamingThis =
        this.#store.renamingTab?.groupId === groupId &&
        this.#store.renamingTab?.viewId === vid;

      let tabDiv = entry.tabElements.get(vid);
      if (!tabDiv) {
        tabDiv = document.createElement('div');
        entry.tabElements.set(vid, tabDiv);
      }
      tabDiv.style.cursor = isEdgeBarGroup
        ? 'default'
        : isLocked
          ? 'pointer'
          : '';
      tabDiv.setAttribute('role', 'tab');
      tabDiv.setAttribute('aria-selected', String(isActive));
      tabDiv.setAttribute('aria-controls', `rd-tabpanel-${vid}`);
      tabDiv.id = `rd-tab-${groupId}-${vid}`;
      tabDiv.tabIndex = isEdgeBarGroup ? -1 : isActive ? 0 : -1;
      tabDiv.setAttribute('data-tab-view-id', vid);
      tabDiv.className = [
        'rd-tab',
        isActive ? 'active' : '',
        isEdgeBarGroup ? 'edgebar-single' : '',
        pinned ? 'pinned' : '',
        preview ? 'preview' : '',
      ]
        .filter(Boolean)
        .join(' ');
      tabDiv.title = `${specTitle}${
        preview ? ' (Preview - Double click to keep open)' : ''
      }${pinned ? ' [Pinned]' : ''}`;

      const activateThisTab = () => {
        this.#store.setLayoutState(
          (prev) => ({
            ...prev,
            activeGroupId: groupId,
            rootGrid: activateViewInGroupInTree(prev.rootGrid, vid, groupId),
          }),
          { recordHistory: false }
        );
      };

      const closeThisTab = () => {
        this.#store.requestCloseView(vid);
      };

      tabDiv.ondragstart = (e) => e.preventDefault();
      tabDiv.onpointerdown = (e) => {
        if (
          (e.target as HTMLElement).closest(
            '.rd-tab-close, .rd-tab__btn, input'
          )
        ) {
          return;
        }
        if (!isActive || !isFocused) {
          activateThisTab();
        }
        if (!isLocked) {
          this.#dragManager.startDockDragSession(
            e,
            isEdgeBarGroup ? 'edge-item' : 'tab',
            vid,
            groupId
          );
        }
      };

      tabDiv.onauxclick = (e) => {
        if (e.button === 1 && isClosable && !isLocked) {
          e.preventDefault();
          e.stopPropagation();
          closeThisTab();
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
        if (preview) {
          this.#store.controller.promotePreviewView(vid);
          return;
        }
        if (renamable) {
          this.#store.renamingTab = {
            groupId,
            viewId: vid,
            value: specTitle,
          };
          this.#store.notify();
          return;
        }
        if (isEdgeBarGroup) {
          this.#store.toggleMaximizeGroup(groupId);
        }
      };

      tabDiv.oncontextmenu = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.#store.contextMenu = {
          x: e.clientX,
          y: e.clientY,
          viewId: vid,
          groupId,
        };
        this.#store.notify();
      };

      tabDiv.onkeydown = (e) => {
        if (isRenamingThis) return;
        if (views.length === 0) return;

        const { key } = e;
        if (key === 'ArrowRight' || key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          const step = key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + views.length) % views.length;
          const nextVid = views[nextIdx];
          this.#store.setLayoutState(
            (prev) => ({
              ...prev,
              activeGroupId: groupId,
              rootGrid: activateViewInGroupInTree(
                prev.rootGrid,
                nextVid,
                groupId
              ),
            }),
            { recordHistory: false }
          );
          const nextEl = entry?.tabListEl.querySelector<HTMLElement>(
            `[data-tab-view-id="${nextVid}"]`
          );
          nextEl?.focus();
        } else if (key === 'Home' || key === 'End') {
          e.preventDefault();
          e.stopPropagation();
          const nextVid =
            key === 'Home' ? views[0] : views[views.length - 1];
          this.#store.setLayoutState(
            (prev) => ({
              ...prev,
              activeGroupId: groupId,
              rootGrid: activateViewInGroupInTree(
                prev.rootGrid,
                nextVid,
                groupId
              ),
            }),
            { recordHistory: false }
          );
          const nextEl = entry?.tabListEl.querySelector<HTMLElement>(
            `[data-tab-view-id="${nextVid}"]`
          );
          nextEl?.focus();
        } else if (key === 'Enter' || key === ' ') {
          e.preventDefault();
          activateThisTab();
        } else if (key === 'Delete' && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeThisTab();
        } else if (key === 'F2' && renamable) {
          e.preventDefault();
          e.stopPropagation();
          this.#store.renamingTab = {
            groupId,
            viewId: vid,
            value: specTitle,
          };
          this.#store.notify();
        }
      };

      const tabPropsBase: Omit<RedDokiaTabRenderProps, 'defaultTab'> = {
        viewId: vid,
        viewSpec,
        group: node,
        groupId,
        isActive,
        focused: isFocused,
        isPreview: Boolean(preview),
        isRenaming: isRenamingThis,
        startRename: () => {
          this.#store.renamingTab = {
            groupId,
            viewId: vid,
            value: specTitle,
          };
          this.#store.notify();
        },
        activate: activateThisTab,
        close: closeThisTab,
        togglePin: () => this.#store.controller.togglePinView(vid),
        controller: this.#store.controller,
      };

      const existingInput = tabDiv.querySelector('.rd-tab-rename-input');
      const tabSlotFn =
        !hasCustomRenderTab &&
        typeof this.#store.options.renderTab === 'function'
          ? (this.#store.options.renderTab as any)
          : undefined;

      if (isRenamingThis && existingInput) {
        // Preserve active rename input focus
      } else if (hasCustomRenderTab && !isRenamingThis) {
        if (existingInput || tabDiv.hasAttribute('data-default-tab')) {
          tabDiv.innerHTML = '';
          tabDiv.removeAttribute('data-default-tab');
        }
        const slotKey = `${groupId}:${vid}`;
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
          this.#tabSlotCleanups.push(res);
        } else if (res && typeof res === 'object' && res.unmount) {
          this.#tabSlotCleanups.push(res.unmount);
        }
      } else {
        tabDiv.innerHTML = '';
        tabDiv.setAttribute('data-default-tab', 'true');
        this.#populateDefaultTabContent(
          tabDiv,
          viewSpec,
          isClosable && !isLocked,
          isRenamingThis,
          closeThisTab,
          () => this.#store.controller.togglePinView(vid)
        );
      }

      const currentChildAtIdx = entry.tabListEl.children[idx];
      if (currentChildAtIdx !== tabDiv) {
        entry.tabListEl.insertBefore(tabDiv, currentChildAtIdx || null);
      }
      if (isActive && entry.lastActiveViewId !== vid) {
        newlyActivatedTabEl = tabDiv;
      }
    }

    for (const [vid, cachedTabEl] of entry.tabElements.entries()) {
      if (!activeTabIdsInGroup.has(vid)) {
        cachedTabEl.remove();
        entry.tabElements.delete(vid);
      }
    }

    if (newlyActivatedTabEl) {
      entry.lastActiveViewId = activeVid;
      scrollActiveTabIntoView(newlyActivatedTabEl);
    }
    syncTabListScrollIndicators(entry.tabListEl);

    // Rebuild group header actions
    this.#syncGroupHeaderActions(
      entry,
      gRect,
      isFocused,
      isMaximized,
      isLocked,
      hasCustomRenderGroupHeaderActions
    );

    // Drawer resize handle
    if (isDrawer && edgeSlot) {
      if (!entry.drawerHandleEl) {
        entry.drawerHandleEl = document.createElement('div');
        entry.sectionEl.appendChild(entry.drawerHandleEl);
      }
      const handleClass = edgeSlot.startsWith('bottom')
        ? 'bottom'
        : edgeSlot.startsWith('left')
          ? 'left'
          : 'right';
      entry.drawerHandleEl.className = `rd-drawer-resize-handle ${handleClass}`;
      entry.drawerHandleEl.title =
        localeStrings.drawerResizeTooltip || '드래그하여 드로어 오버레이 크기 조절';
      entry.drawerHandleEl.onpointerdown = (e) => {
        this.#drawerResizeManager.handleDrawerResizePointerDown(
          e,
          edgeSlot,
          gRect
        );
      };
    } else if (entry.drawerHandleEl) {
      entry.drawerHandleEl.remove();
      entry.drawerHandleEl = null;
    }

    // Body content: either empty contents or active view hostEl
    if (views.length === 0) {
      if (!entry.emptyContentsEl) {
        entry.emptyContentsEl = document.createElement('div');
        entry.emptyContentsEl.className = 'rd-empty-contents';
        entry.bodyEl.appendChild(entry.emptyContentsEl);
      }
      const emptyContentsSlotFn =
        !hasCustomRenderEmptyContents &&
        typeof this.#store.options.renderEmptyContents === 'function'
          ? (this.#store.options.renderEmptyContents as any)
          : undefined;

      if (hasCustomRenderEmptyContents) {
        if (entry.emptyContentsEl.hasAttribute('data-default-empty')) {
          entry.emptyContentsEl.innerHTML = '';
          entry.emptyContentsEl.removeAttribute('data-default-empty');
        }
        this.customEmptyContentsSlots.set(groupId, entry.emptyContentsEl);
      } else if (emptyContentsSlotFn) {
        if (!entry.customEmptyCleanup && !entry.customEmptyUpdate) {
          entry.emptyContentsEl.innerHTML = '';
          entry.emptyContentsEl.removeAttribute('data-default-empty');
          const res = invokeDomSlotHandler(
            emptyContentsSlotFn,
            entry.emptyContentsEl,
            this.#store.controller,
            { controller: this.#store.controller }
          );
          if (typeof res === 'function') {
            entry.customEmptyCleanup = res;
          } else if (res && typeof res === 'object') {
            entry.customEmptyUpdate = res.update ?? null;
            entry.customEmptyCleanup = res.unmount ?? null;
          }
        } else if (entry.customEmptyUpdate) {
          entry.customEmptyUpdate(this.#store.controller);
        }
      } else {
        entry.emptyContentsEl.innerHTML = '';
        entry.emptyContentsEl.setAttribute('data-default-empty', 'true');
        const boxSvg = createSvgIconElement('Box', 'rd-empty-contents-svg');
        if (boxSvg) entry.emptyContentsEl.appendChild(boxSvg);
        const msg = document.createElement('div');
        msg.textContent = localeStrings.emptyContentsMessage;
        entry.emptyContentsEl.appendChild(msg);
        const sub = document.createElement('div');
        sub.style.fontSize = '11px';
        sub.style.opacity = '0.75';
        sub.textContent =
          localeStrings.emptyContentsSubMessage ||
          'Use Top Menu → View or Ctrl+K to open a panel';
        entry.emptyContentsEl.appendChild(sub);
      }
    } else {
      if (entry.emptyContentsEl) {
        if (entry.customEmptyCleanup) {
          entry.customEmptyCleanup();
          entry.customEmptyCleanup = null;
        }
        entry.customEmptyUpdate = null;
        entry.emptyContentsEl.remove();
        entry.emptyContentsEl = null;
      }
      if (activeVid) {
        const hostEl = this.#getOrCreateViewHost(activeVid);
        hostEl.style.display = 'flex';
        safeMoveElement(entry.bodyEl, hostEl);
      }
    }
  }

  #populateDefaultTabContent(
    tabDiv: HTMLElement,
    viewSpec: ReturnType<RedDokiaStore['getViewsMap']> extends Map<
      string,
      infer V
    >
      ? V
      : never,
    isClosable: boolean,
    isRenamingThis: boolean,
    closeThisTab: () => void,
    togglePinThisTab: () => void
  ): void {
    const localeStrings = this.#store.getLocaleStrings();
    const { icon, preview, title, badge, pinned, dirty } = viewSpec;

    const iconCleanup = renderIconIntoDom(
      tabDiv,
      icon,
      'rd-tab-svg-icon rd-tab__icon',
      this.#customIconBridge
    );
    if (iconCleanup) this.#iconCleanups.push(iconCleanup);

    if (isRenamingThis && this.#store.renamingTab) {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'rd-tab-rename-input rd-tab__rename-input';
      input.value = this.#store.renamingTab.value;
      input.addEventListener('pointerdown', (e) => e.stopPropagation());
      input.addEventListener('click', (e) => e.stopPropagation());
      input.addEventListener('dblclick', (e) => e.stopPropagation());
      input.addEventListener('input', () => {
        if (this.#store.renamingTab) {
          this.#store.renamingTab.value = input.value;
        }
      });
      input.addEventListener('blur', () => {
        this.#store.commitTabRename();
      });
      input.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') {
          e.preventDefault();
          this.#store.commitTabRename();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.#store.renamingTab = null;
          this.#store.notify();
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
        preview ? ' rd-tab__title--preview' : ''
      }`;
      titleSpan.textContent = title;
      tabDiv.appendChild(titleSpan);
    }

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
        localeStrings.pinnedTooltip || '고정됨 (클릭하여 고정 해제)';
      const pinSvg = createSvgIconElement('Pin', 'rd-icon-xs rd-tab-pin-svg');
      if (pinSvg) pinBtn.appendChild(pinSvg);
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePinThisTab();
      });
      tabDiv.appendChild(pinBtn);
    } else if (dirty) {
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
          closeThisTab();
        });
        tabDiv.appendChild(dirtyBtn);
      } else {
        const dotWrap = document.createElement('span');
        dotWrap.className = 'rd-tab__btn';
        dotWrap.title = localeStrings.dirtyTooltip || '저장되지 않은 변경사항';
        const dot = document.createElement('span');
        dot.className = 'rd-tab-dirty-dot rd-tab__dirty-dot';
        dotWrap.appendChild(dot);
        tabDiv.appendChild(dotWrap);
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
        closeThisTab();
      });
      tabDiv.appendChild(closeBtn);
    }
  }

  #syncGroupHeaderActions(
    entry: GroupDomEntry,
    gRect: GroupGeometry,
    isFocused: boolean,
    isMaximized: boolean,
    isLocked: boolean,
    hasCustomRenderGroupHeaderActions: boolean
  ): void {
    const { groupId, actionsWrapEl } = entry;
    const { node, drawer } = gRect;
    const {
      edgeBar,
      drawer: nodeDrawer,
      views,
      activeViewId,
      edgeSlot,
      isContentsRootGroup,
      role,
    } = node;
    const localeStrings = this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();
    const showGroupHeaderActions =
      this.#store.options.showGroupHeaderActions ?? false;
    const isOverflowOpen = this.#overflowDropdownGroupId === groupId;

    actionsWrapEl.innerHTML = '';

    const isEdgeBarGroup = Boolean(edgeBar || nodeDrawer) || Boolean(drawer);

    // 1. Overflow dropdown button when tabs >= 2 (non-EdgeBar groups only)
    if (!isEdgeBarGroup && views.length >= 2) {
      const overWrap = document.createElement('div');
      overWrap.className = 'rd-tab-overflow-wrap';

      const overBtn = document.createElement('button');
      overBtn.type = 'button';
      overBtn.className = `rd-group-action-btn rd-tab-overflow-btn${
        isOverflowOpen ? ' active' : ''
      }`;
      overBtn.title = `${localeStrings.overflowTabsTooltip} (${views.length})`;
      const chevSvg = createSvgIconElement(
        'ChevronDown',
        'rd-group-action-svg'
      );
      if (chevSvg) overBtn.appendChild(chevSvg);
      const countSpan = document.createElement('span');
      countSpan.className = 'rd-tab-overflow-count';
      countSpan.textContent = String(views.length);
      overBtn.appendChild(countSpan);
      overBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.#overflowDropdownGroupId = isOverflowOpen ? null : groupId;
        this.#store.notify();
      });
      overWrap.appendChild(overBtn);

      if (isOverflowOpen) {
        const drop = document.createElement('div');
        drop.className = 'rd-tab-overflow-dropdown';
        drop.addEventListener('pointerdown', (e) => e.stopPropagation());

        for (let i = 0; i < views.length; i++) {
          const vid = views[i];
          const v = viewsMap.get(vid);
          if (!v) continue;
          const isAct = activeViewId === vid;

          const itemBtn = document.createElement('button');
          itemBtn.type = 'button';
          itemBtn.className = 'rd-context-item';
          const lbl = document.createElement('span');
          lbl.className = 'rd-context-item-label';
          const chk = createSvgIconElement(
            'Check',
            `rd-context-svg-icon${isAct ? ' active' : ' muted'}`
          );
          if (chk) lbl.appendChild(chk);
          const cleanup = renderIconIntoDom(
            lbl,
            v.icon,
            'rd-context-svg-icon',
            this.#customIconBridge
          );
          if (cleanup) this.#iconCleanups.push(cleanup);
          const txt = document.createElement('span');
          txt.textContent = v.title;
          lbl.appendChild(txt);
          if (v.pinned) {
            const pSvg = createSvgIconElement('Pin', 'rd-tab-pin-svg');
            if (pSvg) lbl.appendChild(pSvg);
          }
          if (v.dirty) {
            const dot = document.createElement('span');
            dot.className = 'rd-tab-dirty-dot';
            lbl.appendChild(dot);
          }
          itemBtn.appendChild(lbl);
          itemBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.#store.setLayoutState(
              (prev) => ({
                ...prev,
                activeGroupId: groupId,
                rootGrid: activateViewInGroupInTree(
                  prev.rootGrid,
                  vid,
                  groupId
                ),
              }),
              { recordHistory: false }
            );
            this.#overflowDropdownGroupId = null;
            this.#store.notify();
          });
          drop.appendChild(itemBtn);
        }
        overWrap.appendChild(drop);
      }

      actionsWrapEl.appendChild(overWrap);
    }

    // 2. Custom Group Header Actions Slot
    const headerProps: RedDokiaGroupHeaderRenderProps = {
      groupId,
      group: node,
      activeViewId,
      activeViewSpec: activeViewId ? viewsMap.get(activeViewId) : undefined,
      focused: isFocused,
      maximized: isMaximized,
      controller: this.#store.controller,
    };

    const headerSlotFn =
      !hasCustomRenderGroupHeaderActions &&
      typeof this.#store.options.renderGroupHeaderActions === 'function'
        ? (this.#store.options.renderGroupHeaderActions as any)
        : undefined;

    if (hasCustomRenderGroupHeaderActions) {
      if (!entry.customHeaderSlotEl) {
        entry.customHeaderSlotEl = document.createElement('span');
        entry.customHeaderSlotEl.style.display = 'inline-flex';
        entry.customHeaderSlotEl.style.alignItems = 'center';
        entry.customHeaderSlotEl.style.gap = '2px';
      }
      actionsWrapEl.appendChild(entry.customHeaderSlotEl);
      this.customHeaderSlots.set(groupId, {
        groupId,
        hostEl: entry.customHeaderSlotEl,
        props: headerProps,
      });
    } else if (headerSlotFn) {
      if (!entry.customHeaderSlotEl) {
        entry.customHeaderSlotEl = document.createElement('span');
        entry.customHeaderSlotEl.style.display = 'inline-flex';
        entry.customHeaderSlotEl.style.alignItems = 'center';
        entry.customHeaderSlotEl.style.gap = '2px';
        const res = invokeDomSlotHandler(
          headerSlotFn,
          entry.customHeaderSlotEl,
          headerProps,
          headerProps
        );
        if (typeof res === 'function') {
          entry.customHeaderCleanup = res;
        } else if (res && typeof res === 'object') {
          entry.customHeaderUpdate = res.update ?? null;
          entry.customHeaderCleanup = res.unmount ?? null;
        }
      } else if (entry.customHeaderUpdate) {
        entry.customHeaderUpdate(headerProps);
      }
      actionsWrapEl.appendChild(entry.customHeaderSlotEl);
    }

    if (isLocked) {
      const lockBadge = document.createElement('span');
      lockBadge.className = 'rd-group-lock-badge';
      lockBadge.title =
        localeStrings.lockedGroupTooltip || '잠긴 그룹 (분할 및 탭 이동 제한)';
      const lSvg = createSvgIconElement('Lock', 'rd-group-action-svg');
      if (lSvg) lockBadge.appendChild(lSvg);
      actionsWrapEl.appendChild(lockBadge);
    }

    const { edgeDrawerSlots, edgeBars, statusBarVisible } =
      this.#store.layoutState;
    const isDrawerSlot = Boolean(edgeSlot && edgeDrawerSlots?.[edgeSlot]);
    const hasTopBar = this.#store.isTopBarEnabled();
    const canRestoreCollapsedEdge = Boolean(
      edgeSlot &&
        (((edgeSlot.startsWith('left') || edgeSlot === 'bottom-left') &&
          (edgeBars.left || hasTopBar)) ||
          ((edgeSlot.startsWith('right') || edgeSlot === 'bottom-right') &&
            (edgeBars.right || hasTopBar)) ||
          (edgeSlot.startsWith('bottom') &&
            (edgeBars.bottom || statusBarVisible || hasTopBar)))
    );

    if (edgeSlot && (showGroupHeaderActions || isDrawerSlot)) {
      const dBtn = this.#createActionBtn(
        'Layers',
        isDrawerSlot
          ? localeStrings.drawerActiveTooltip
          : localeStrings.drawerInactiveTooltip,
        () => this.#store.toggleEdgeSlotDrawerMode(edgeSlot)
      );
      if (isDrawerSlot) {
        dBtn.style.color = '#60a5fa';
      }
      actionsWrapEl.appendChild(dBtn);
    }

    if (showGroupHeaderActions) {
      if (!isLocked && !edgeBar && activeViewId) {
        actionsWrapEl.appendChild(
          this.#createActionBtn(
            'Columns',
            localeStrings.splitRightHeaderTooltip,
            () =>
              this.#store.splitGroupWithOptionalDuplicate(
                groupId,
                activeViewId,
                'right'
              )
          )
        );
        actionsWrapEl.appendChild(
          this.#createActionBtn(
            'Rows',
            localeStrings.splitDownHeaderTooltip,
            () =>
              this.#store.splitGroupWithOptionalDuplicate(
                groupId,
                activeViewId,
                'bottom'
              )
          )
        );
        actionsWrapEl.appendChild(
          this.#createActionBtn(
            'AppWindow',
            localeStrings.floatViewHeaderTooltip,
            () => this.#store.floatView(activeViewId)
          )
        );
      }
    }

    if (showGroupHeaderActions || isMaximized) {
      actionsWrapEl.appendChild(
        this.#createActionBtn(
          isMaximized ? 'Minimize2' : 'Maximize2',
          isMaximized
            ? localeStrings.restoreGroupTooltip
            : localeStrings.maximizeGroupTooltip,
          () => this.#store.toggleMaximizeGroup(groupId)
        )
      );
    }

    // Show '-' (Collapse Panel) button by default ONLY on restorable peripheral edge/tool groups
    // (where an EdgeBar, TopBar, or StatusBar exists to reopen the collapsed panel), or when showGroupHeaderActions is explicitly enabled for a tool group.
    const shouldShowCollapseBtn =
      !isLocked &&
      !isMaximized &&
      !isContentsRootGroup &&
      (canRestoreCollapsedEdge || (showGroupHeaderActions && role === 'tool'));

    if (shouldShowCollapseBtn) {
      actionsWrapEl.appendChild(
        this.#createActionBtn(
          'Minus',
          localeStrings.collapsePanelTooltip,
          () => {
            this.#store.setLayoutState((prev) => ({
              ...prev,
              rootGrid: setGroupCollapsedInTree(prev.rootGrid, groupId, true),
            }));
          }
        )
      );
    }
  }

  #createActionBtn(
    iconName: string,
    title: string,
    onClick: () => void
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rd-group-action-btn';
    btn.title = title;
    const svg = createSvgIconElement(iconName, 'rd-group-action-svg');
    if (svg) btn.appendChild(svg);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  #clearTransientCleanups(): void {
    for (let i = 0; i < this.#iconCleanups.length; i++) {
      this.#iconCleanups[i]();
    }
    this.#iconCleanups.length = 0;

    for (let i = 0; i < this.#tabSlotCleanups.length; i++) {
      this.#tabSlotCleanups[i]();
    }
    this.#tabSlotCleanups.length = 0;
  }

  #cleanupGroupEntry(entry: GroupDomEntry): void {
    if (entry.customHeaderCleanup) {
      entry.customHeaderCleanup();
      entry.customHeaderCleanup = null;
    }
    if (entry.customEmptyCleanup) {
      entry.customEmptyCleanup();
      entry.customEmptyCleanup = null;
    }
  }

  public destroy(): void {
    this.#clearTransientCleanups();
    for (const entry of this.#groupEntries.values()) {
      this.#cleanupGroupEntry(entry);
      entry.sectionEl.remove();
    }
    this.#groupEntries.clear();
  }
}
