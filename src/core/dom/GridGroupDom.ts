import {
  createSvgIconElement,
  REDDOKIA_FAVICON_SVG,
} from '../icons/svgRegistry';
import { syncTabListScrollIndicators } from '../tabScrollErgonomics';
import type {
  RedDokiaGroupGeometry,
  RedDokiaGroupActionsRenderProps,
  RedDokiaSolvedGeometry,
} from '../types';
import {
  activateViewInGroupInTree,
  type RedDokiaStore,
  setGroupCollapsedInTree,
} from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import {
  type CustomIconBridge,
  invokeDomSlotHandler,
  renderIconIntoDom,
  safeMoveElement,
  scrollActiveTabIntoView,
} from './domUtils';

interface GroupDomEntry {
  groupId: string;
  sectionEl: HTMLElement;
  headerEl: HTMLDivElement;
  tabListEl: HTMLDivElement;
  tabElements: Map<string, HTMLDivElement>;
  actionsWrapEl: HTMLDivElement;
  customActionsEl: HTMLDivElement | null;
  mountedGroupActionsRef?: unknown;
  customActionsUsesDynamicMount?: boolean;
  customActionsCleanup: (() => void) | null;
  customActionsUpdate: ((props: RedDokiaGroupActionsRenderProps) => void) | null;
  bodyEl: HTMLDivElement;
  emptyContentsEl: HTMLDivElement | null;
  mountedEmptyRef?: unknown;
  customEmptyUsesDynamicMount?: boolean;
  customEmptyCleanup: (() => void) | null;
  customEmptyUpdate: ((ctrl: any) => void) | null;
  lastActiveViewId: string | null;
}

/**
 * Vanilla DOM renderer for docked groups (`.rd-group`).
 * Uses keyed DOM caching and `safeMoveElement` to reparent persistent view hosts without unmounting.
 *
 * @ko 도킹 그리드 그룹(`.rd-group`)을 키 기반 DOM 캐싱으로 렌더링하고, `safeMoveElement`를 통해 영구 뷰 호스트 컨테이너를 언마운트 없이 이동시키는 컨트롤러입니다.
 */
export class GridGroupDom {
  #store: RedDokiaStore;
  #gridEl: HTMLElement;
  #dragManager: DockDragManager;
  #getOrCreateViewHost: (viewId: string) => HTMLElement;
  #customIconBridge?: CustomIconBridge;
  #mountDynamicComponent?: (
    comp: unknown,
    container: HTMLElement,
    initialProps: any
  ) => any;

  #groupEntries: Map<string, GroupDomEntry> = new Map();
  #visibleGroupIds: Set<string> = new Set();
  #activeTabIdsBuf: Set<string> = new Set();
  #pendingScrollCheckLists: HTMLElement[] = [];
  #overflowDropdownGroupId: string | null = null;
  #iconCleanups: Array<() => void> = [];
  #customEmptyContentsSlots: Map<string, HTMLElement> = new Map();
  #customGroupActionsSlots: Map<
    string,
    {
      hostEl: HTMLElement;
      props: RedDokiaGroupActionsRenderProps;
      renderer: unknown;
    }
  > = new Map();

  public get customEmptyContentsSlots(): ReadonlyMap<string, HTMLElement> {
    return this.#customEmptyContentsSlots;
  }

  public get customGroupActionsSlots(): ReadonlyMap<
    string,
    {
      hostEl: HTMLElement;
      props: RedDokiaGroupActionsRenderProps;
      renderer: unknown;
    }
  > {
    return this.#customGroupActionsSlots;
  }

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    dragManager: DockDragManager,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    customIconBridge?: CustomIconBridge,
    mountDynamicComponent?: (
      comp: unknown,
      container: HTMLElement,
      initialProps: any
    ) => any
  ) {
    this.#store = store;
    this.#gridEl = gridEl;
    this.#dragManager = dragManager;
    this.#getOrCreateViewHost = getOrCreateViewHost;
    this.#customIconBridge = customIconBridge;
    this.#mountDynamicComponent = mountDynamicComponent;
  }

  public closeOverflowDropdown(): void {
    if (this.#overflowDropdownGroupId !== null) {
      this.#overflowDropdownGroupId = null;
      this.#store.notify();
    }
  }

  public sync(
    geometry: RedDokiaSolvedGeometry,
    options: {
      hasCustomRenderEmptyContents: boolean;
      hasCustomGroupActions?: (renderer?: unknown) => boolean;
    }
  ): void {
    this.#clearTransientCleanups();
    this.#customEmptyContentsSlots.clear();
    this.#customGroupActionsSlots.clear();

    const visibleGroupIds = this.#visibleGroupIds;
    visibleGroupIds.clear();
    this.#pendingScrollCheckLists.length = 0;

    const groupRects = geometry.groupRects;
    for (const groupId in groupRects) {
      const gRect = groupRects[groupId];
      if (gRect.collapsed) continue;
      visibleGroupIds.add(groupId);
      this.#syncSingleGroup(groupId, gRect, options);
    }

    for (const [gid, entry] of this.#groupEntries) {
      if (!visibleGroupIds.has(gid)) {
        this.#cleanupGroupEntry(entry);
        entry.sectionEl.remove();
        this.#groupEntries.delete(gid);
      }
    }

    // Batch read-phase scroll indicator checks AFTER all style writes to avoid layout thrashing
    for (let i = 0; i < this.#pendingScrollCheckLists.length; i++) {
      syncTabListScrollIndicators(this.#pendingScrollCheckLists[i]);
    }
    this.#pendingScrollCheckLists.length = 0;
  }

  #syncSingleGroup(
    groupId: string,
    gRect: RedDokiaGroupGeometry,
    options: {
      hasCustomRenderEmptyContents: boolean;
      hasCustomGroupActions?: (renderer?: unknown) => boolean;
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
        customActionsEl: null,
        customActionsCleanup: null,
        customActionsUpdate: null,
        bodyEl,
        emptyContentsEl: null,
        customEmptyCleanup: null,
        customEmptyUpdate: null,
        lastActiveViewId: null,
      };
      this.#groupEntries.set(groupId, entry);
    }

    const { top, left, width, height, node } = gRect;
    const {
      locked,
      showHeader: rawShowHeader,
      edgeBar,
      role,
      isContentsRootGroup,
      views,
      activeViewId: activeVid,
    } = node;
    const { activeGroupId, maximizedGroupId } = this.#store.layoutState;
    const isFocused = activeGroupId === groupId;
    const isMaximized = maximizedGroupId === groupId;
    const isLocked = Boolean(locked);
    const showHeader = rawShowHeader !== false;

    const localeStrings = this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();
    const isEdgeBarGroup = Boolean(edgeBar);
    const isContentsGroup =
      !isEdgeBarGroup && Boolean(isContentsRootGroup || role === 'document');
    const {
      hasCustomRenderEmptyContents,
      hasCustomGroupActions,
    } = options;

    entry.sectionEl.setAttribute('aria-label', `Panel group ${groupId}`);
    const nextGroupClass =
      'rd-group' +
      (isFocused ? ' focused' : '') +
      (isContentsGroup ? ' contents-group' : '') +
      (isEdgeBarGroup ? ' edgebar-group' : '') +
      (isLocked ? ' locked' : '');
    if (entry.sectionEl.className !== nextGroupClass) {
      entry.sectionEl.className = nextGroupClass;
    }
    entry.sectionEl.style.top = `${top}px`;
    entry.sectionEl.style.left = `${left}px`;
    entry.sectionEl.style.width = `${width}px`;
    entry.sectionEl.style.height = `${height}px`;
    entry.sectionEl.style.zIndex = isFocused ? '2' : '1';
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

    // Rebuild tab list
    let newlyActivatedTabEl: HTMLElement | null = null;
    const activeTabIdsInGroup = this.#activeTabIdsBuf;
    activeTabIdsInGroup.clear();
    const headerViews = isEdgeBarGroup
      ? activeVid
        ? [activeVid]
        : views.slice(0, 1)
      : views;

    for (let idx = 0; idx < headerViews.length; idx++) {
      const vid = headerViews[idx];
      const viewSchema = viewsMap.get(vid);
      if (!viewSchema) continue;
      activeTabIdsInGroup.add(vid);
      const {
        title: specTitle,
        pinned,
        closable,
      } = viewSchema;

      const isActive = activeVid === vid;
      const isClosable =
        !pinned &&
        (isEdgeBarGroup ? closable === true : closable !== false);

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
      ]
        .filter(Boolean)
        .join(' ');
      tabDiv.title = `${specTitle}${pinned ? ' [Pinned]' : ''}`;

      const activateThisTab = () => {
        this.#store.setLayoutState(
          (prev) => ({
            ...prev,
            activeGroupId: groupId,
            rootGrid: activateViewInGroupInTree(prev.rootGrid, vid, groupId),
          })
        );
      };

      const closeThisTab = () => {
        this.#store.requestCloseView(vid);
      };

      tabDiv.ondragstart = (e) => e.preventDefault();
      tabDiv.onpointerdown = (e) => {
        if ((e.target as HTMLElement).closest('.rd-tab__btn')) {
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
        if ((e.target as HTMLElement).closest('.rd-tab__btn')) {
          return;
        }
        e.stopPropagation();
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
            })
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
            })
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
        }
      };

      tabDiv.innerHTML = '';
      tabDiv.setAttribute('data-default-tab', 'true');
      this.#populateDefaultTabContent(
        tabDiv,
        viewSchema,
        isClosable && !isLocked,
        closeThisTab,
        () => this.#store.controller.togglePinView(vid)
      );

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
    this.#pendingScrollCheckLists.push(entry.tabListEl);

    // Rebuild group header actions
    this.#syncGroupHeaderActions(
      entry,
      gRect,
      isMaximized,
      isLocked,
      hasCustomGroupActions
    );

    // Body content: either empty contents or active view hostEl
    if (views.length === 0) {
      if (!entry.emptyContentsEl) {
        entry.emptyContentsEl = document.createElement('div');
        entry.emptyContentsEl.className = 'rd-empty-contents';
        entry.bodyEl.appendChild(entry.emptyContentsEl);
      }
      const emptyContentsRenderer = !hasCustomRenderEmptyContents
        ? this.#store.getActiveEmptyContentsRenderer()
        : undefined;

      if (hasCustomRenderEmptyContents) {
        if (entry.emptyContentsEl.hasAttribute('data-default-empty')) {
          entry.emptyContentsEl.innerHTML = '';
          entry.emptyContentsEl.removeAttribute('data-default-empty');
        }
        this.#customEmptyContentsSlots.set(groupId, entry.emptyContentsEl);
      } else if (emptyContentsRenderer) {
        const { controller } = this.#store;
        if (
          (!entry.customEmptyCleanup && !entry.customEmptyUpdate) ||
          entry.mountedEmptyRef !== emptyContentsRenderer
        ) {
          if (entry.customEmptyCleanup) {
            entry.customEmptyCleanup();
            entry.customEmptyCleanup = null;
          }
          entry.customEmptyUpdate = null;
          entry.emptyContentsEl.innerHTML = '';
          entry.emptyContentsEl.removeAttribute('data-default-empty');
          entry.mountedEmptyRef = emptyContentsRenderer;

          const slotProps = { controller };
          let res: any;
          if (
            this.#mountDynamicComponent &&
            (typeof emptyContentsRenderer === 'object' ||
              typeof emptyContentsRenderer === 'function')
          ) {
            entry.customEmptyUsesDynamicMount = true;
            res = this.#mountDynamicComponent(
              emptyContentsRenderer,
              entry.emptyContentsEl,
              slotProps
            );
          } else if (typeof emptyContentsRenderer === 'function') {
            entry.customEmptyUsesDynamicMount = false;
            res = invokeDomSlotHandler(
              emptyContentsRenderer as any,
              entry.emptyContentsEl,
              controller,
              slotProps
            );
          }
          if (typeof res === 'function') {
            entry.customEmptyCleanup = res;
          } else if (res && typeof res === 'object') {
            entry.customEmptyUpdate = res.update ?? null;
            entry.customEmptyCleanup = res.unmount ?? res.destroy ?? null;
          }
        } else if (entry.customEmptyUpdate) {
          entry.customEmptyUpdate(
            entry.customEmptyUsesDynamicMount ? { controller } : controller
          );
        }
      } else {
        const subText =
          localeStrings.emptyContentsSubMessage ||
          'Drag a tab here or customize via renderEmptyContents';
        const emptySig = `${localeStrings.emptyContentsMessage}|${subText}`;
        if (
          entry.emptyContentsEl.getAttribute('data-default-empty') !== emptySig
        ) {
          entry.emptyContentsEl.innerHTML = '';
          entry.emptyContentsEl.setAttribute('data-default-empty', emptySig);
          const brandSvg = createSvgIconElement(
            REDDOKIA_FAVICON_SVG,
            'rd-empty-contents-svg'
          );
          if (brandSvg) entry.emptyContentsEl.appendChild(brandSvg);
          const msg = document.createElement('div');
          msg.textContent = localeStrings.emptyContentsMessage;
          entry.emptyContentsEl.appendChild(msg);
          const sub = document.createElement('div');
          sub.style.fontSize = '11px';
          sub.style.opacity = '0.75';
          sub.textContent = subText;
          entry.emptyContentsEl.appendChild(sub);
        }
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
    viewSchema: ReturnType<RedDokiaStore['getViewsMap']> extends Map<
      string,
      infer V
    >
      ? V
      : never,
    isClosable: boolean,
    closeThisTab: () => void,
    togglePinThisTab: () => void
  ): void {
    const localeStrings = this.#store.getLocaleStrings();
    const { icon, title, badge, pinned, dirty } = viewSchema;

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
        dirtyBtn.className = 'rd-tab__btn rd-tab__btn--dirty';
        dirtyBtn.title =
          localeStrings.dirtyClosableTooltip ||
          '저장되지 않은 변경사항 (클릭하여 닫기)';
        const dot = document.createElement('span');
        dot.className = 'rd-tab__dirty-dot';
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
        dot.className = 'rd-tab__dirty-dot';
        dotWrap.appendChild(dot);
        tabDiv.appendChild(dotWrap);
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
        closeThisTab();
      });
      tabDiv.appendChild(closeBtn);
    }
  }

  #syncGroupHeaderActions(
    entry: GroupDomEntry,
    gRect: RedDokiaGroupGeometry,
    isMaximized: boolean,
    isLocked: boolean,
    hasCustomGroupActions?: (renderer?: unknown) => boolean
  ): void {
    const { groupId, actionsWrapEl } = entry;
    const { node } = gRect;
    const {
      edgeBar,
      views,
      activeViewId,
      edgeSlot,
      isContentsRootGroup,
    } = node;
    const localeStrings = this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();
    const isOverflowOpen = this.#overflowDropdownGroupId === groupId;

    // Preserve persistent customActionsEl across action bar rebuilds to avoid unmounting portals/components
    if (entry.customActionsEl && entry.customActionsEl.parentNode === actionsWrapEl) {
      actionsWrapEl.removeChild(entry.customActionsEl);
    }
    actionsWrapEl.innerHTML = '';

    const resolvedActiveViewId = activeViewId || views[0] || null;
    const activeGroupActions =
      this.#store.resolveGroupActions(resolvedActiveViewId);
    const useFrameworkPortal = Boolean(
      hasCustomGroupActions?.(activeGroupActions)
    );
    const directGroupActions = !useFrameworkPortal
      ? activeGroupActions
      : undefined;

    if (useFrameworkPortal || directGroupActions) {
      const actionProps: RedDokiaGroupActionsRenderProps = {
        groupId,
        activeViewId: resolvedActiveViewId,
        viewSchema: resolvedActiveViewId
          ? viewsMap.get(resolvedActiveViewId)
          : undefined,
        views: [...views],
        controller: this.#store.controller,
        layoutState: this.#store.layoutState,
      };

      if (!entry.customActionsEl) {
        entry.customActionsEl = document.createElement('div');
        entry.customActionsEl.className = 'rd-group-custom-actions';
        entry.customActionsEl.addEventListener('pointerdown', (e) =>
          e.stopPropagation()
        );
      }
      actionsWrapEl.appendChild(entry.customActionsEl);

      if (useFrameworkPortal) {
        if (entry.customActionsCleanup) {
          entry.customActionsCleanup();
          entry.customActionsCleanup = null;
          entry.customActionsUpdate = null;
          entry.mountedGroupActionsRef = undefined;
          entry.customActionsEl.innerHTML = '';
        }
        this.#customGroupActionsSlots.set(groupId, {
          hostEl: entry.customActionsEl,
          props: actionProps,
          renderer: activeGroupActions,
        });
      } else if (directGroupActions) {
        if (entry.mountedGroupActionsRef !== directGroupActions) {
          if (entry.customActionsCleanup) {
            entry.customActionsCleanup();
            entry.customActionsCleanup = null;
            entry.customActionsUpdate = null;
          }
          entry.customActionsEl.innerHTML = '';
          entry.mountedGroupActionsRef = directGroupActions;
          if (
            this.#mountDynamicComponent &&
            (typeof directGroupActions === 'object' ||
              typeof directGroupActions === 'function')
          ) {
            entry.customActionsUsesDynamicMount = true;
            const res = this.#mountDynamicComponent(
              directGroupActions,
              entry.customActionsEl,
              actionProps
            );
            if (typeof res === 'function') {
              entry.customActionsCleanup = res;
            } else if (res && typeof res === 'object') {
              entry.customActionsUpdate =
                typeof res.update === 'function'
                  ? res.update.bind(res)
                  : null;
              entry.customActionsCleanup =
                typeof res.unmount === 'function'
                  ? res.unmount.bind(res)
                  : null;
            }
          } else {
            entry.customActionsUsesDynamicMount = false;
            const res = invokeDomSlotHandler(
              directGroupActions as any,
              entry.customActionsEl,
              actionProps as any
            );
            if (typeof res === 'function') {
              entry.customActionsCleanup = res;
            } else if (res && typeof res === 'object') {
              entry.customActionsUpdate =
                typeof res.update === 'function'
                  ? (res.update.bind(res) as (
                      props: RedDokiaGroupActionsRenderProps
                    ) => void)
                  : null;
              entry.customActionsCleanup =
                typeof res.unmount === 'function'
                  ? res.unmount.bind(res)
                  : null;
            }
          }
        } else {
          entry.customActionsUpdate?.(actionProps);
        }
      }
    } else if (entry.customActionsEl) {
      if (entry.customActionsCleanup) {
        entry.customActionsCleanup();
        entry.customActionsCleanup = null;
        entry.customActionsUpdate = null;
      }
      entry.mountedGroupActionsRef = undefined;
      entry.customActionsEl = null;
    }

    const isEdgeBarGroup = Boolean(edgeBar);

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
            dot.className = 'rd-tab__dirty-dot';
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
              })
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

    if (isLocked) {
      const lockBadge = document.createElement('span');
      lockBadge.className = 'rd-group-lock-badge';
      lockBadge.title =
        localeStrings.lockedGroupTooltip || '잠긴 그룹 (분할 및 탭 이동 제한)';
      const lSvg = createSvgIconElement('Lock', 'rd-group-action-svg');
      if (lSvg) lockBadge.appendChild(lSvg);
      actionsWrapEl.appendChild(lockBadge);
    }

    const { edgeBars } = this.#store.layoutState;
    const hasTopBar = this.#store.isTopBarEnabled();
    const canRestoreCollapsedEdge = Boolean(
      edgeSlot &&
        (((edgeSlot.startsWith('left') || edgeSlot === 'bottom-left') &&
          (edgeBars.left || hasTopBar)) ||
          ((edgeSlot.startsWith('right') || edgeSlot === 'bottom-right') &&
            (edgeBars.right || hasTopBar)))
    );

    if (isMaximized) {
      actionsWrapEl.appendChild(
        this.#createActionBtn(
          'Minimize2',
          localeStrings.restoreGroupTooltip,
          () => this.#store.toggleMaximizeGroup(groupId)
        )
      );
    }

    const shouldShowCollapseBtn =
      !isLocked &&
      !isMaximized &&
      !isContentsRootGroup &&
      canRestoreCollapsedEdge;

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
  }

  #cleanupGroupEntry(entry: GroupDomEntry): void {
    if (entry.customEmptyCleanup) {
      entry.customEmptyCleanup();
      entry.customEmptyCleanup = null;
    }
    if (entry.customActionsCleanup) {
      entry.customActionsCleanup();
      entry.customActionsCleanup = null;
      entry.customActionsUpdate = null;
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
