import { createSvgIconElement } from '../icons/svgRegistry';
import type { RedDokiaStore } from '../RedDokiaStore';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

/**
 * Clamps context menu `(x, y)` coordinates so the popup remains within the browser viewport.
 *
 * @param x - Requested client X coordinate
 * @param y - Requested client Y coordinate
 * @param menuWidth - Estimated menu width in pixels
 * @param menuHeight - Estimated menu height in pixels
 * @returns Viewport-clamped `{ x, y }` coordinates
 * @ko 컨텍스트 메뉴가 브라우저 뷰포트 바깥으로 잘리지 않도록 `(x, y)` 좌표를 보정합니다.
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

export interface ContextMenuActionItem {
  id: string;
  label: string;
  shortcut?: string;
  icon?: unknown;
  danger?: boolean;
  dividerBefore?: boolean;
  onClick: () => void;
}

/**
 * Builds the ordered list of context menu actions for a given `(viewId, groupId)` in `RedDokiaStore`.
 *
 * @ko 지정된 `(viewId, groupId)`에 대해 표시할 탭 컨텍스트 메뉴 항목 배열을 생성합니다.
 */
export function buildTabContextMenuItems(
  store: RedDokiaStore,
  viewId: string,
  groupId: string
): ContextMenuActionItem[] {
  const { layoutState, controller, options } = store;
  const { floatingGroups, edgeDrawerSlots } = layoutState;
  const localeStrings = store.getLocaleStrings();
  const viewsMap = store.getViewsMap();
  const targetViewSpec = viewsMap.get(viewId);
  const floatingHost =
    (floatingGroups || []).find(
      (fg) => fg.id === groupId || fg.views.includes(viewId)
    ) || null;
  const isFloatingContext = Boolean(floatingHost);

  const allGroups = store.getAllGroups();
  const gridGroup = allGroups.find((g) => g.id === groupId) || null;
  const edgeSlot = gridGroup?.edgeSlot;
  const isEdgeBarManaged = Boolean(gridGroup?.edgeBar || gridGroup?.drawer);
  const isGroupLocked = Boolean(gridGroup?.locked || isEdgeBarManaged);
  const groupViewsCount = floatingHost
    ? floatingHost.views.length
    : gridGroup
      ? gridGroup.views.length
      : 1;
  const isClosable =
    !targetViewSpec?.pinned &&
    (isEdgeBarManaged
      ? targetViewSpec?.closable === true
      : targetViewSpec?.closable !== false);
  const isDrawerMode = edgeSlot
    ? Boolean(edgeDrawerSlots?.[edgeSlot])
    : false;

  const closeMenu = () => {
    store.contextMenu = null;
    store.notify();
  };

  const items: ContextMenuActionItem[] = [];

  if (isEdgeBarManaged) {
    if (targetViewSpec?.renamable) {
      items.push({
        id: 'rename-tab',
        label: localeStrings.renameTab,
        icon: 'Pencil',
        onClick: () => {
          store.contextMenu = null;
          store.renamingTab = {
            groupId,
            viewId,
            value: targetViewSpec?.title || viewId,
          };
          closeMenu();
        },
      });
    }

    if (isClosable) {
      items.push({
        id: 'close-tab',
        label: localeStrings.closeTab,
        shortcut: 'Del',
        icon: 'X',
        danger: true,
        onClick: () => {
          store.contextMenu = null;
          store.requestCloseView(viewId);
          closeMenu();
        },
      });
    }

    if (edgeSlot) {
      items.push({
        id: 'toggle-drawer-mode',
        label: isDrawerMode
          ? localeStrings.switchToDockedMode || '그리드 고정 도킹 모드로 전환'
          : localeStrings.switchToDrawerMode ||
            'Slide-Over 드로어 모드로 전환',
        icon: 'Layers',
        dividerBefore: items.length > 0,
        onClick: () => {
          store.contextMenu = null;
          store.toggleEdgeSlotDrawerMode(edgeSlot);
          closeMenu();
        },
      });
    }

    items.push(
      {
        id: 'maximize-group',
        label: localeStrings.maximizeRestoreGroup,
        icon: 'Maximize2',
        dividerBefore: !edgeSlot && items.length > 0,
        onClick: () => {
          store.contextMenu = null;
          store.toggleMaximizeGroup(groupId);
          closeMenu();
        },
      },
      {
        id: 'collapse-panel',
        label: localeStrings.collapsePanelTooltip || '패널 접기',
        icon: 'Minus',
        onClick: () => {
          store.contextMenu = null;
          store.controller.toggleGroupCollapse(groupId);
          closeMenu();
        },
      }
    );
  } else {
    if (targetViewSpec?.preview) {
      items.push({
        id: 'keep-open-preview',
        label: localeStrings.keepOpenPreview,
        shortcut: 'DblClick',
        icon: 'CheckCircle2',
        onClick: () => {
          store.contextMenu = null;
          store.controller.promotePreviewView(viewId);
          closeMenu();
        },
      });
    }

    if (targetViewSpec?.renamable) {
      items.push({
        id: 'rename-tab',
        label: localeStrings.renameTab,
        icon: 'Pencil',
        onClick: () => {
          store.contextMenu = null;
          store.renamingTab = {
            groupId,
            viewId,
            value: targetViewSpec?.title || viewId,
          };
          closeMenu();
        },
      });
    }

    items.push({
      id: 'toggle-pin',
      label: targetViewSpec?.pinned
        ? localeStrings.unpinTab
        : localeStrings.pinTab,
      icon: targetViewSpec?.pinned ? 'PinOff' : 'Pin',
      onClick: () => {
        store.contextMenu = null;
        store.controller.togglePinView(viewId);
        closeMenu();
      },
    });

    if (isClosable) {
      items.push({
        id: 'close-tab',
        label: localeStrings.closeTab,
        shortcut: 'Del',
        icon: 'X',
        danger: true,
        onClick: () => {
          store.contextMenu = null;
          store.requestCloseView(viewId);
          closeMenu();
        },
      });
    }

    if (!isFloatingContext) {
      items.push(
        {
          id: 'close-others',
          label: localeStrings.closeOtherTabs,
          icon: 'XCircle',
          dividerBefore: true,
          onClick: () => {
            store.contextMenu = null;
            store.controller.closeOtherViews(groupId, viewId);
            closeMenu();
          },
        },
        {
          id: 'close-right',
          label: localeStrings.closeTabsToRight,
          icon: 'ArrowRightToLine',
          onClick: () => {
            store.contextMenu = null;
            store.controller.closeViewsToRight(groupId, viewId);
            closeMenu();
          },
        },
        {
          id: 'close-saved',
          label: localeStrings.closeSavedTabs,
          icon: 'CheckCircle2',
          onClick: () => {
            store.contextMenu = null;
            store.controller.closeSavedViews(groupId);
            closeMenu();
          },
        },
        {
          id: 'close-all',
          label: localeStrings.closeAllTabs,
          icon: 'Trash2',
          danger: true,
          onClick: () => {
            store.contextMenu = null;
            store.controller.closeAllViews(groupId);
            closeMenu();
          },
        }
      );
    }

    if (!isFloatingContext && !isGroupLocked) {
      items.push(
        {
          id: 'split-right',
          label: localeStrings.splitRightMove,
          icon: 'Columns',
          dividerBefore: true,
          onClick: () => {
            store.contextMenu = null;
            store.splitGroupWithOptionalDuplicate(groupId, viewId, 'right');
            closeMenu();
          },
        },
        {
          id: 'split-down',
          label: localeStrings.splitDownMove,
          icon: 'Rows',
          onClick: () => {
            store.contextMenu = null;
            store.splitGroupWithOptionalDuplicate(groupId, viewId, 'bottom');
            closeMenu();
          },
        }
      );
    }

    if (isFloatingContext) {
      items.push({
        id: 'redock-view',
        label: localeStrings.redockToGrid,
        shortcut: 'Dock',
        icon: 'Layout',
        dividerBefore: true,
        onClick: () => {
          store.contextMenu = null;
          store.redockFloatingView(viewId);
          closeMenu();
        },
      });
      if (groupViewsCount > 1 && floatingHost) {
        items.push({
          id: 'redock-group',
          label:
            localeStrings.redockGroupToGrid ||
            '그룹 전체 그리드로 복귀 (Re-dock All)',
          shortcut: 'Dock All',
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
        shortcut: 'Alt+Drag',
        icon: 'AppWindow',
        dividerBefore: true,
        onClick: () => {
          store.contextMenu = null;
          store.floatView(viewId);
          closeMenu();
        },
      });
      if (!isGroupLocked && groupViewsCount > 1) {
        items.push({
          id: 'float-group',
          label:
            localeStrings.floatGroupWindow ||
            '그룹 전체 플로팅 분리 (Float Group)',
          shortcut: 'Group',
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
      shortcut: 'Pop-out',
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
        label:
          localeStrings.popoutGroupWindow ||
          '그룹 전체 새 창 분리 (Pop-out Group)',
        shortcut: 'Pop-out All',
        icon: 'ExternalLink',
        onClick: () => {
          store.contextMenu = null;
          store.popoutGroup(floatingHost ? floatingHost.id : groupId);
          closeMenu();
        },
      });
    }

    if (!isFloatingContext) {
      items.push(
        {
          id: 'maximize-group',
          label: localeStrings.maximizeRestoreGroup,
          icon: 'Maximize2',
          dividerBefore: true,
          onClick: () => {
            store.contextMenu = null;
            store.toggleMaximizeGroup(groupId);
            closeMenu();
          },
        },
        {
          id: 'lock-group',
          label: isGroupLocked
            ? localeStrings.unlockGroup || '그룹 잠금 해제'
            : localeStrings.lockGroup || '그룹 레이아웃 잠금',
          icon: isGroupLocked ? 'Unlock' : 'Lock',
          onClick: () => {
            store.contextMenu = null;
            store.controller.toggleGroupLock(groupId);
            closeMenu();
          },
        }
      );

      if (edgeSlot) {
        items.push({
          id: 'toggle-drawer-mode',
          label: isDrawerMode
            ? localeStrings.switchToDockedMode || '고정 그리드 모드로 전환'
            : localeStrings.switchToDrawerMode ||
              '슬라이드 오버 드로어 모드로 전환',
          icon: 'Layers',
          onClick: () => {
            store.contextMenu = null;
            store.toggleEdgeSlotDrawerMode(edgeSlot);
            closeMenu();
          },
        });
      }
    }
  }

  const extraItems =
    (targetViewSpec &&
      options.getTabContextMenuItems?.({
        viewId,
        viewSpec: targetViewSpec,
        groupId,
        controller,
      })) ||
    [];
  for (let i = 0; i < extraItems.length; i++) {
    const { id, label, icon, danger, dividerBefore, action } = extraItems[i];
    items.push({
      id: `custom:${id}`,
      label,
      icon,
      danger,
      dividerBefore: i === 0 || dividerBefore,
      onClick: () => {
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
  #iconCleanups: Array<() => void> = [];

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#customIconBridge = customIconBridge;
  }

  public sync(): void {
    this.#clearIconCleanups();
    const ctx = this.#store.contextMenu;
    if (!ctx) {
      if (this.#menuEl) {
        this.#menuEl.remove();
        this.#menuEl = null;
      }
      return;
    }

    if (!this.#menuEl) {
      this.#menuEl = document.createElement('div');
      this.#menuEl.className = 'rd-context-menu';
      this.#menuEl.setAttribute('role', 'menu');
      this.#menuEl.addEventListener('pointerdown', (e) => e.stopPropagation());
      this.#rootEl.appendChild(this.#menuEl);
    }

    const { x, y, viewId, groupId } = ctx;
    const pos = clampContextMenuPosition(x, y);
    this.#menuEl.style.left = `${pos.x}px`;
    this.#menuEl.style.top = `${pos.y}px`;
    this.#menuEl.innerHTML = '';

    const items = buildTabContextMenuItems(this.#store, viewId, groupId);

    for (let i = 0; i < items.length; i++) {
      const { dividerBefore, danger, icon, label, shortcut, onClick } =
        items[i];
      if (dividerBefore && i > 0) {
        const div = document.createElement('div');
        div.className = 'rd-context-divider';
        this.#menuEl.appendChild(div);
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `rd-context-item${danger ? ' danger' : ''}`;

      const labelWrap = document.createElement('span');
      labelWrap.className = 'rd-context-item-label';
      if (icon) {
        if (typeof icon === 'string') {
          const svg = createSvgIconElement(icon, 'rd-context-svg-icon');
          if (svg) labelWrap.appendChild(svg);
        } else {
          const cleanup = renderIconIntoDom(
            labelWrap,
            icon,
            'rd-context-svg-icon',
            this.#customIconBridge
          );
          if (cleanup) this.#iconCleanups.push(cleanup);
        }
      }
      const textNode = document.createElement('span');
      textNode.textContent = label;
      labelWrap.appendChild(textNode);
      btn.appendChild(labelWrap);

      if (shortcut) {
        const kbd = document.createElement('span');
        kbd.className = 'rd-kbd';
        kbd.textContent = shortcut;
        btn.appendChild(kbd);
      }

      btn.addEventListener('click', () => {
        onClick();
      });

      this.#menuEl.appendChild(btn);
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
    if (this.#menuEl) {
      this.#menuEl.remove();
      this.#menuEl = null;
    }
  }
}
