import type { RedDokiaStore } from '../RedDokiaStore';
import type {
  RedDokiaEdgeSlot,
  RedDokiaTabContextMenuItem,
  RedDokiaTabContextMenuOption,
  RedDokiaTabContextMenuProps,
} from '../types';
import { createSvgIconElement } from '../icons/svgRegistry';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

/**
 * Clamps context menu `(x, y)` coordinates so the popup remains within the browser viewport.
 * @ko 컨텍스트 메뉴가 브라우저 뷰포트 바깥으로 잘리지 않도록 `(x, y)` 좌표를 보정합니다.
 *
 * @param x - Requested client X coordinate
 * @ko @param x - 요청된 클라이언트 X 좌표
 * @param y - Requested client Y coordinate
 * @ko @param y - 요청된 클라이언트 Y 좌표
 * @param menuWidth - Estimated menu width in pixels
 * @ko @param menuWidth - 예상 메뉴 가로 너비 (px)
 * @param menuHeight - Estimated menu height in pixels
 * @ko @param menuHeight - 예상 메뉴 세로 높이 (px)
 * @param viewportWidth - Optional viewport width override in pixels
 * @ko @param viewportWidth - 선택적 뷰포트 가로 너비 오버라이드 (px)
 * @param viewportHeight - Optional viewport height override in pixels
 * @ko @param viewportHeight - 선택적 뷰포트 세로 높이 오버라이드 (px)
 * @param margin - Minimum edge safety margin in pixels (default: `8`)
 * @ko @param margin - 뷰포트 가장자리 최소 안전 여백 (px, 기본값: `8`)
 * @returns Viewport-clamped `{ x, y }` coordinates
 * @ko @returns 뷰포트 경계 내부로 보정된 `{ x, y }` 좌표
 */
export function clampContextMenuPosition(
  x: number,
  y: number,
  menuWidth = 228,
  menuHeight = 460,
  viewportWidth?: number,
  viewportHeight?: number,
  margin = 8
): { x: number; y: number } {
  const vw =
    viewportWidth ??
    (typeof window !== 'undefined' && window.innerWidth > 0
      ? window.innerWidth
      : 1280);
  const vh =
    viewportHeight ??
    (typeof window !== 'undefined' && window.innerHeight > 0
      ? window.innerHeight
      : 800);
  const clampedX = Math.max(margin, Math.min(x, vw - menuWidth - margin));
  const clampedY = Math.max(margin, Math.min(y, vh - menuHeight - margin));
  return { x: clampedX, y: clampedY };
}

/**
 * Resolved action item rendered inside a tab or EdgeBar context menu.
 *
 * @ko 탭 또는 EdgeBar 컨텍스트 메뉴에 렌더링되는 단일 액션 항목 모델입니다.
 */
export interface ContextMenuActionItem {
  id: string;
  label: string;
  shortcut?: string;
  icon?: unknown;
  danger?: boolean;
  disabled?: boolean;
  checked?: boolean;
  dividerBefore?: boolean;
  children?: ContextMenuActionItem[];
  onClick: () => void;
}

const EDGE_SLOT_MENU_ORDER: ReadonlyArray<{
  slot: RedDokiaEdgeSlot;
  icon: string;
  localeKey:
    | 'edgeSlotLeftTop'
    | 'edgeSlotLeftBottom'
    | 'edgeSlotBottomLeft'
    | 'edgeSlotBottomRight'
    | 'edgeSlotRightBottom'
    | 'edgeSlotRightTop';
}> = [
  { slot: 'left-top', icon: 'EdgeSlotLeftTop', localeKey: 'edgeSlotLeftTop' },
  {
    slot: 'left-bottom',
    icon: 'EdgeSlotLeftBottom',
    localeKey: 'edgeSlotLeftBottom',
  },
  {
    slot: 'bottom-left',
    icon: 'EdgeSlotBottomLeft',
    localeKey: 'edgeSlotBottomLeft',
  },
  {
    slot: 'bottom-right',
    icon: 'EdgeSlotBottomRight',
    localeKey: 'edgeSlotBottomRight',
  },
  {
    slot: 'right-bottom',
    icon: 'EdgeSlotRightBottom',
    localeKey: 'edgeSlotRightBottom',
  },
  {
    slot: 'right-top',
    icon: 'EdgeSlotRightTop',
    localeKey: 'edgeSlotRightTop',
  },
];

/**
 * Builds the JetBrains-style right-click context menu items for a peripheral EdgeBar rail icon.
 *
 * @ko 외곽 EdgeBar 레일 아이콘 우클릭 시 표시할 컨텍스트 메뉴 항목 배열을 생성합니다.
 */
export function buildEdgeBarContextMenuItems(
  store: RedDokiaStore,
  viewId: string,
  groupId: string,
  edgeSlot?: RedDokiaEdgeSlot
): ContextMenuActionItem[] {
  const localeStrings = store.getLocaleStrings();
  const gridGroup = store.getAllGroups().find((g) => g.id === groupId) || null;
  const currentSlot = edgeSlot ?? gridGroup?.edgeSlot;
  const isExpanded = Boolean(
    gridGroup && !gridGroup.collapsed && gridGroup.activeViewId === viewId
  );
  const showLabels = Boolean(store.layoutState.edgeBars.showLabels);

  const closeMenu = () => {
    store.contextMenu = null;
    store.notify();
  };

  const moveSubItems: ContextMenuActionItem[] = EDGE_SLOT_MENU_ORDER.map(
    ({ slot, icon, localeKey }) => {
      const isCurrent = currentSlot === slot;
      return {
        id: `edge-move-to:${slot}`,
        label: localeStrings[localeKey],
        icon,
        disabled: isCurrent,
        onClick: () => {
          if (isCurrent) return;
          store.contextMenu = null;
          store.moveViewToEdgeSlot(viewId, slot);
          closeMenu();
        },
      };
    }
  );

  return [
    {
      id: 'edge-hide',
      label: localeStrings.edgeHide,
      disabled: !isExpanded,
      onClick: () => {
        if (!isExpanded) return;
        store.contextMenu = null;
        store.controller.toggleCollapseGroup(groupId);
        closeMenu();
      },
    },
    {
      id: 'edge-move-to',
      label: localeStrings.edgeMoveTo,
      dividerBefore: true,
      children: moveSubItems,
      onClick: () => {},
    },
    {
      id: 'edge-float',
      label: localeStrings.floatWindow,
      icon: 'AppWindow',
      dividerBefore: true,
      onClick: () => {
        store.contextMenu = null;
        store.floatView(viewId);
        closeMenu();
      },
    },
    {
      id: 'edge-popout',
      label: localeStrings.popoutWindow,
      icon: 'ExternalLink',
      onClick: () => {
        store.contextMenu = null;
        store.popoutView(viewId);
        closeMenu();
      },
    },
    {
      id: 'edge-show-names',
      label: localeStrings.edgeShowToolWindowNames,
      checked: showLabels,
      dividerBefore: true,
      onClick: () => {
        store.contextMenu = null;
        store.setEdgeBarLabelsVisible(!showLabels);
        closeMenu();
      },
    },
  ];
}

/**
 * Builds the ordered list of context menu actions for a given `(viewId, groupId)` in `RedDokiaStore`
 * following modern IDE section ordering (`Close` -> `Pin & Split` -> `Float / Pop-out` -> `Maximize & Lock`),
 * automatically omitting bulk-close items on single-tab groups and hiding close/pin actions on `closable: false` tabs.
 *
 * @ko 지정된 `(viewId, groupId)`에 대해 현대적 IDE 표준 순서(`닫기` -> `고정 및 분할` -> `플로팅 / 팝아웃 분리` -> `그룹 최대화 및 잠금`)로 탭 컨텍스트 메뉴 항목 배열을 생성하며, 단일 탭 그룹의 일괄 닫기와 `closable: false` 탭의 닫기·고정 항목을 자동 필터링합니다.
 */
export function buildTabContextMenuItems(
  store: RedDokiaStore,
  viewId: string,
  groupId: string
): ContextMenuActionItem[] {
  const { layoutState, controller, options } = store;
  const { floatingGroups } = layoutState;
  const localeStrings = store.getLocaleStrings();
  const viewsMap = store.getViewsMap();
  const targetViewSchema = viewsMap.get(viewId);
  const floatingHost =
    (floatingGroups || []).find(
      (fg) => fg.id === groupId || fg.views.includes(viewId)
    ) || null;
  const isFloatingContext = Boolean(floatingHost);

  const allGroups = store.getAllGroups();
  const gridGroup = allGroups.find((g) => g.id === groupId) || null;
  const isEdgeBarManaged = Boolean(gridGroup?.edgeBar);
  const isGroupLocked = Boolean(gridGroup?.locked || isEdgeBarManaged);
  const groupViews = floatingHost
    ? floatingHost.views
    : gridGroup
      ? gridGroup.views
      : [viewId];
  const groupViewsCount = groupViews.length;
  const isEdgeOriginFloating = Boolean(floatingHost?.originEdgeSlot);
  const isViewClosable = (vid: string): boolean => {
    const schema = viewsMap.get(vid);
    if (schema?.pinned) return false;
    if (isEdgeBarManaged || isEdgeOriginFloating) {
      return schema?.closable === true;
    }
    return schema?.closable !== false;
  };
  const isClosable = isViewClosable(viewId);
  const canTogglePin = Boolean(
    targetViewSchema?.pinned || targetViewSchema?.closable !== false
  );
  const pivotIndex = groupViews.indexOf(viewId);
  const hasClosableOthers = groupViews.some(
    (vid) => vid !== viewId && isViewClosable(vid)
  );
  const hasClosableRight =
    pivotIndex >= 0 &&
    groupViews.slice(pivotIndex + 1).some((vid) => isViewClosable(vid));
  const hasClosableSaved = groupViews.some(
    (vid) => isViewClosable(vid) && !viewsMap.get(vid)?.dirty
  );
  const hasAnyClosableInGroup = groupViews.some((vid) => isViewClosable(vid));

  const closeMenu = () => {
    store.contextMenu = null;
    store.notify();
  };

  const items: ContextMenuActionItem[] = [];

  if (isEdgeBarManaged) {
    if (isClosable) {
      items.push({
        id: 'close-tab',
        label: localeStrings.closeTab,
        icon: 'X',
        onClick: () => {
          store.contextMenu = null;
          store.requestCloseView(viewId);
          closeMenu();
        },
      });
    }

    items.push(
      {
        id: 'maximize-group',
        label: localeStrings.maximizeRestoreGroup,
        icon: 'Maximize2',
        dividerBefore: items.length > 0,
        onClick: () => {
          store.contextMenu = null;
          store.toggleMaximizeGroup(groupId);
          closeMenu();
        },
      },
      {
        id: 'collapse-panel',
        label: localeStrings.collapsePanel,
        icon: 'Minus',
        onClick: () => {
          store.contextMenu = null;
          store.controller.toggleCollapseGroup(groupId);
          closeMenu();
        },
      }
    );
  } else {
    // 1. Close Section (Top of menu: Close -> Close Others -> Close to the Right -> Close Saved -> Close All)
    if (isClosable) {
      items.push({
        id: 'close-tab',
        label: localeStrings.closeTab,
        icon: 'X',
        onClick: () => {
          store.contextMenu = null;
          store.requestCloseView(viewId);
          closeMenu();
        },
      });
    }

    if (!isFloatingContext && groupViewsCount > 1 && hasAnyClosableInGroup) {
      items.push(
        {
          id: 'close-others',
          label: localeStrings.closeOtherTabs,
          icon: 'XCircle',
          disabled: !hasClosableOthers,
          onClick: () => {
            if (!hasClosableOthers) return;
            store.contextMenu = null;
            store.controller.closeOtherViews(groupId, viewId);
            closeMenu();
          },
        },
        {
          id: 'close-right',
          label: localeStrings.closeTabsToRight,
          icon: 'ArrowRightToLine',
          disabled: !hasClosableRight,
          onClick: () => {
            if (!hasClosableRight) return;
            store.contextMenu = null;
            store.controller.closeViewsToRight(groupId, viewId);
            closeMenu();
          },
        },
        {
          id: 'close-saved',
          label: localeStrings.closeSavedTabs,
          icon: 'CheckCircle2',
          disabled: !hasClosableSaved,
          onClick: () => {
            if (!hasClosableSaved) return;
            store.contextMenu = null;
            store.controller.closeSavedViews(groupId);
            closeMenu();
          },
        },
        {
          id: 'close-all',
          label: localeStrings.closeAllTabs,
          icon: 'Trash2',
          disabled: !hasAnyClosableInGroup,
          onClick: () => {
            if (!hasAnyClosableInGroup) return;
            store.contextMenu = null;
            store.controller.closeAllViews(groupId);
            closeMenu();
          },
        }
      );
    }

    // 2. Pin & Split Section
    const hasCloseSection = items.length > 0;
    let addedPinOrSplit = false;

    if (canTogglePin) {
      items.push({
        id: 'toggle-pin',
        label: targetViewSchema?.pinned
          ? localeStrings.unpinTab
          : localeStrings.pinTab,
        icon: targetViewSchema?.pinned ? 'PinOff' : 'Pin',
        dividerBefore: hasCloseSection,
        onClick: () => {
          store.contextMenu = null;
          store.controller.togglePinView(viewId);
          closeMenu();
        },
      });
      addedPinOrSplit = true;
    }

    if (!isFloatingContext && !isGroupLocked && groupViewsCount > 1) {
      items.push(
        {
          id: 'split-right',
          label: localeStrings.splitRightMove,
          icon: 'Columns',
          dividerBefore: hasCloseSection && !addedPinOrSplit,
          onClick: () => {
            store.contextMenu = null;
            store.splitGroupWithView(groupId, viewId, 'right');
            closeMenu();
          },
        },
        {
          id: 'split-down',
          label: localeStrings.splitDownMove,
          icon: 'Rows',
          onClick: () => {
            store.contextMenu = null;
            store.splitGroupWithView(groupId, viewId, 'bottom');
            closeMenu();
          },
        }
      );
    }

    // 3. Detach / Windowing Section (Float / Re-dock / Pop-out)
    if (isFloatingContext) {
      items.push({
        id: 'redock-view',
        label: isEdgeOriginFloating
          ? localeStrings.redockToEdgeBar
          : localeStrings.redockToGrid,
        icon: isEdgeOriginFloating ? 'ArrowRightToLine' : 'Layout',
        dividerBefore: items.length > 0,
        onClick: () => {
          store.contextMenu = null;
          if (isEdgeOriginFloating && floatingHost) {
            store.redockFloatingGroup(floatingHost.id);
          } else {
            store.redockFloatingView(viewId);
          }
          closeMenu();
        },
      });
      if (groupViewsCount > 1 && floatingHost) {
        items.push({
          id: 'redock-group',
          label: localeStrings.redockGroupToGrid,
          icon: 'Layers',
          onClick: () => {
            store.contextMenu = null;
            store.redockFloatingGroup(floatingHost.id);
            closeMenu();
          },
        });
      }
    } else {
      items.push({
        id: 'float-view',
        label: localeStrings.floatWindow,
        icon: 'AppWindow',
        dividerBefore: items.length > 0,
        onClick: () => {
          store.contextMenu = null;
          store.floatView(viewId);
          closeMenu();
        },
      });
      if (!isGroupLocked && groupViewsCount > 1) {
        items.push({
          id: 'float-group',
          label: localeStrings.floatGroupWindow,
          icon: 'Layers',
          onClick: () => {
            store.contextMenu = null;
            store.floatGroup(groupId);
            closeMenu();
          },
        });
      }
    }

    items.push({
      id: 'popout-view',
      label: localeStrings.popoutWindow,
      icon: 'ExternalLink',
      onClick: () => {
        store.contextMenu = null;
        store.popoutView(viewId);
        closeMenu();
      },
    });

    if ((!isGroupLocked || isFloatingContext) && groupViewsCount > 1) {
      items.push({
        id: 'popout-group',
        label: localeStrings.popoutGroupWindow,
        icon: 'ExternalLink',
        onClick: () => {
          store.contextMenu = null;
          store.popoutGroup(floatingHost ? floatingHost.id : groupId);
          closeMenu();
        },
      });
    }

    // 4. Group Management Section (Maximize / Restore & Lock)
    if (!isFloatingContext) {
      items.push(
        {
          id: 'maximize-group',
          label: localeStrings.maximizeRestoreGroup,
          icon: 'Maximize2',
          dividerBefore: items.length > 0,
          onClick: () => {
            store.contextMenu = null;
            store.toggleMaximizeGroup(groupId);
            closeMenu();
          },
        },
        {
          id: 'lock-group',
          label: isGroupLocked
            ? localeStrings.unlockGroup
            : localeStrings.lockGroup,
          icon: isGroupLocked ? 'Unlock' : 'Lock',
          onClick: () => {
            store.contextMenu = null;
            store.controller.toggleLockGroup(groupId);
            closeMenu();
          },
        }
      );
    }
  }

  const defaultItems: RedDokiaTabContextMenuItem[] = items.map((item) => ({
    id: item.id,
    label: item.label,
    shortcut: item.shortcut,
    icon: item.icon as RedDokiaTabContextMenuItem['icon'],
    danger: item.danger,
    disabled: item.disabled,
    dividerBefore: item.dividerBefore,
    action: item.onClick,
  }));

  const ctxProps: RedDokiaTabContextMenuProps = {
    viewId,
    viewSchema: targetViewSchema,
    groupId,
    controller,
    defaultItems,
  };

  const activeMenuOption: RedDokiaTabContextMenuOption | undefined =
    targetViewSchema?.tabContextMenu !== undefined
      ? targetViewSchema.tabContextMenu
      : options.tabContextMenu;

  let isReplaceMode = false;
  let extraItems: RedDokiaTabContextMenuItem[] = [];

  if (targetViewSchema && activeMenuOption !== undefined) {
    if (Array.isArray(activeMenuOption)) {
      extraItems = activeMenuOption;
    } else if (typeof activeMenuOption === 'function') {
      extraItems = activeMenuOption(ctxProps) || [];
    } else {
      isReplaceMode = activeMenuOption.mode === 'replace';
      const resolver = activeMenuOption.items;
      extraItems =
        typeof resolver === 'function' ? resolver(ctxProps) || [] : resolver || [];
    }
  }

  if (isReplaceMode) {
    const replaced: ContextMenuActionItem[] = [];
    for (let i = 0; i < extraItems.length; i++) {
      const { id, label, shortcut, icon, danger, disabled, dividerBefore, action } =
        extraItems[i];
      replaced.push({
        id,
        label,
        shortcut,
        icon,
        danger,
        disabled,
        dividerBefore,
        onClick: () => {
          if (disabled) return;
          store.contextMenu = null;
          action();
          closeMenu();
        },
      });
    }
    return replaced;
  }

  for (let i = 0; i < extraItems.length; i++) {
    const { id, label, shortcut, icon, danger, disabled, dividerBefore, action } =
      extraItems[i];
    items.push({
      id: `custom:${id}`,
      label,
      shortcut,
      icon,
      danger,
      disabled,
      dividerBefore: i === 0 || dividerBefore,
      onClick: () => {
        if (disabled) return;
        store.contextMenu = null;
        action();
        closeMenu();
      },
    });
  }

  return items;
}

/**
 * Vanilla DOM renderer for the right-click Tab Context Menu (`.rd-context-menu`).
 *
 * @ko 탭 우클릭 컨텍스트 메뉴(`.rd-context-menu`)를 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class TabContextMenuDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #customIconBridge?: CustomIconBridge;
  #menuEl: HTMLDivElement | null = null;
  #submenuEl: HTMLDivElement | null = null;
  #activeSubmenuTriggerEl: HTMLButtonElement | null = null;
  #iconCleanups: Array<() => void> = [];
  #boundOnKeyDown: (e: KeyboardEvent) => void;

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#customIconBridge = customIconBridge;
    this.#boundOnKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.#store.contextMenu) {
        this.#closeSubmenu();
        this.#store.contextMenu = null;
        this.#store.notify();
      }
    };
  }

  public sync(): void {
    this.#clearIconCleanups();
    this.#closeSubmenu();
    const ctx = this.#store.contextMenu;
    if (!ctx) {
      if (this.#menuEl) {
        this.#menuEl.remove();
        this.#menuEl = null;
        if (typeof window !== 'undefined') {
          window.removeEventListener('keydown', this.#boundOnKeyDown);
        }
      }
      return;
    }

    if (!this.#menuEl) {
      this.#menuEl = document.createElement('div');
      this.#menuEl.className = 'rd-context-menu';
      this.#menuEl.setAttribute('role', 'menu');
      this.#menuEl.addEventListener('pointerdown', (e) => e.stopPropagation());
      this.#rootEl.appendChild(this.#menuEl);
      if (typeof window !== 'undefined') {
        window.addEventListener('keydown', this.#boundOnKeyDown);
      }
    }

    const { x, y, viewId, groupId, source, edgeSlot } = ctx;
    const items =
      source === 'edgebar'
        ? buildEdgeBarContextMenuItems(this.#store, viewId, groupId, edgeSlot)
        : buildTabContextMenuItems(this.#store, viewId, groupId);
    if (items.length === 0) {
      this.#menuEl.remove();
      this.#menuEl = null;
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', this.#boundOnKeyDown);
      }
      return;
    }

    this.#menuEl.innerHTML = '';

    for (let i = 0; i < items.length; i++) {
      this.#appendMenuItem(this.#menuEl, items[i], i, false);
    }

    const actualW = this.#menuEl.offsetWidth || 256;
    const actualH = this.#menuEl.offsetHeight || 460;
    const pos = clampContextMenuPosition(x, y, actualW, actualH);
    this.#menuEl.style.left = `${pos.x}px`;
    this.#menuEl.style.top = `${pos.y}px`;
  }

  #appendMenuItem(
    container: HTMLElement,
    item: ContextMenuActionItem,
    index: number,
    isSubmenuItem: boolean
  ): void {
    const {
      dividerBefore,
      danger,
      disabled,
      checked,
      icon,
      label,
      shortcut,
      children,
      onClick,
    } = item;
    if (dividerBefore && index > 0) {
      const div = document.createElement('div');
      div.className = 'rd-context-divider';
      container.appendChild(div);
    }

    const hasSubmenu = Boolean(children && children.length > 0);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', checked !== undefined ? 'menuitemcheckbox' : 'menuitem');
    if (checked !== undefined) {
      btn.setAttribute('aria-checked', String(checked));
    }
    if (hasSubmenu) {
      btn.setAttribute('aria-haspopup', 'menu');
      btn.setAttribute('aria-expanded', 'false');
    }
    btn.className = `rd-context-item${danger ? ' danger' : ''}`;
    if (disabled) {
      btn.disabled = true;
    }

    const labelWrap = document.createElement('span');
    labelWrap.className = 'rd-context-item-label';
    if (icon) {
      const cleanup = renderIconIntoDom(
        labelWrap,
        icon,
        'rd-context-svg-icon',
        this.#customIconBridge
      );
      if (cleanup) this.#iconCleanups.push(cleanup);
    }
    const textNode = document.createElement('span');
    textNode.textContent = label;
    labelWrap.appendChild(textNode);
    btn.appendChild(labelWrap);

    if (hasSubmenu) {
      const chev = createSvgIconElement(
        'ChevronRight',
        'rd-context-submenu-arrow'
      );
      if (chev) btn.appendChild(chev);
    } else if (checked) {
      const chk = createSvgIconElement('Check', 'rd-context-check-icon');
      if (chk) btn.appendChild(chk);
    } else if (shortcut) {
      const kbd = document.createElement('span');
      kbd.className = 'rd-kbd';
      kbd.textContent = shortcut;
      btn.appendChild(kbd);
    }

    if (hasSubmenu && children) {
      const openSub = () => this.#openSubmenu(btn, children);
      btn.addEventListener('mouseenter', openSub);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openSub();
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSub();
        }
      });
    } else {
      if (!isSubmenuItem) {
        btn.addEventListener('mouseenter', () => this.#closeSubmenu());
      }
      btn.addEventListener('click', () => {
        onClick?.();
      });
    }

    container.appendChild(btn);
  }

  #openSubmenu(
    triggerBtn: HTMLButtonElement,
    children: ContextMenuActionItem[]
  ): void {
    if (this.#activeSubmenuTriggerEl === triggerBtn && this.#submenuEl) {
      return;
    }
    this.#closeSubmenu();

    const sub = document.createElement('div');
    sub.className = 'rd-context-submenu';
    sub.setAttribute('role', 'menu');
    sub.addEventListener('pointerdown', (e) => e.stopPropagation());
    sub.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.#closeSubmenu();
        triggerBtn.focus();
      }
    });

    for (let i = 0; i < children.length; i++) {
      this.#appendMenuItem(sub, children[i], i, true);
    }

    this.#rootEl.appendChild(sub);
    this.#submenuEl = sub;
    this.#activeSubmenuTriggerEl = triggerBtn;
    triggerBtn.classList.add('rd-context-item--submenu-open');
    triggerBtn.setAttribute('aria-expanded', 'true');

    const triggerRect = triggerBtn.getBoundingClientRect();
    const menuRect = this.#menuEl?.getBoundingClientRect() ?? triggerRect;
    const subW = sub.offsetWidth || 200;
    const subH = sub.offsetHeight || 220;
    const vw =
      typeof window !== 'undefined' && window.innerWidth > 0
        ? window.innerWidth
        : 1280;
    const vh =
      typeof window !== 'undefined' && window.innerHeight > 0
        ? window.innerHeight
        : 800;
    const margin = 8;

    // Open to the right by default; flip left when overflowing the viewport
    let left = menuRect.right + 4;
    if (left + subW + margin > vw) {
      left = Math.max(margin, menuRect.left - subW - 4);
    }
    const top = Math.max(
      margin,
      Math.min(triggerRect.top - 6, vh - subH - margin)
    );
    sub.style.left = `${left}px`;
    sub.style.top = `${top}px`;
  }

  #closeSubmenu(): void {
    if (this.#activeSubmenuTriggerEl) {
      this.#activeSubmenuTriggerEl.classList.remove(
        'rd-context-item--submenu-open'
      );
      this.#activeSubmenuTriggerEl.setAttribute('aria-expanded', 'false');
      this.#activeSubmenuTriggerEl = null;
    }
    if (this.#submenuEl) {
      this.#submenuEl.remove();
      this.#submenuEl = null;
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
    this.#closeSubmenu();
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.#boundOnKeyDown);
    }
    if (this.#menuEl) {
      this.#menuEl.remove();
      this.#menuEl = null;
    }
  }
}
