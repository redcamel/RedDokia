import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  AppWindow,
  ArrowRightToLine,
  Check,
  CheckCircle2,
  Columns,
  ExternalLink,
  Layers,
  Lock,
  Maximize2,
  Pencil,
  Pin,
  PinOff,
  Rows,
  Trash2,
  Unlock,
  X,
  XCircle
} from 'lucide-react';
import type {
  EdgeSlot,
  LayoutOrientation,
  RedDokiaController,
  RedDokiaLocaleStrings,
  RedDokiaTabContextMenuItem,
  RedDokiaTabContextMenuProps,
  RedDokiaViewSpec
} from '../../core/types';
import { ViewIcon } from './ViewIcon';

/**
 * Clamps raw pointer coordinates so a fixed-position context menu stays fully within viewport margins.
 * @ko 고정 위치(fixed) 컨텍스트 메뉴가 뷰포트 화면 밖으로 잘리지 않도록 좌표를 여백 범위 내로 제한합니다.
 *
 * @param rawX - Initial client X coordinate where the menu was invoked.
 * @ko @param rawX - 메뉴가 호출된 초기 클라이언트 X 좌표입니다.
 * @param rawY - Initial client Y coordinate where the menu was invoked.
 * @ko @param rawY - 메뉴가 호출된 초기 클라이언트 Y 좌표입니다.
 * @param menuWidth - Measured width of the context menu element in pixels.
 * @ko @param menuWidth - 측정된 컨텍스트 메뉴 엘리먼트의 너비(px)입니다.
 * @param menuHeight - Measured height of the context menu element in pixels.
 * @ko @param menuHeight - 측정된 컨텍스트 메뉴 엘리먼트의 높이(px)입니다.
 * @param viewportWidth - Current browser viewport width in pixels.
 * @ko @param viewportWidth - 현재 브라우저 뷰포트의 너비(px)입니다.
 * @param viewportHeight - Current browser viewport height in pixels.
 * @ko @param viewportHeight - 현재 브라우저 뷰포트의 높이(px)입니다.
 * @param margin - Minimum safe distance from viewport edges in pixels (defaults to `8`).
 * @ko @param margin - 뷰포트 가장자리로부터 유지할 최소 안전 여백(px, 기본값 `8`)입니다.
 * @returns Clamped `{ x, y }` screen coordinates.
 * @ko @returns 뷰포트 경계 내로 보정된 `{ x, y }` 화면 좌표를 반환합니다.
 */
export function clampContextMenuPosition(
  rawX: number,
  rawY: number,
  menuWidth: number,
  menuHeight: number,
  viewportWidth: number,
  viewportHeight: number,
  margin: number = 8
): { x: number; y: number } {
  const maxX = Math.max(margin, viewportWidth - menuWidth - margin);
  const maxY = Math.max(margin, viewportHeight - menuHeight - margin);
  return {
    x: Math.max(margin, Math.min(maxX, rawX)),
    y: Math.max(margin, Math.min(maxY, rawY))
  };
}

/**
 * Anchor coordinates and target identifiers for an open tab context menu.
 * @ko 열려 있는 탭 컨텍스트 메뉴의 호출 좌표 및 대상 뷰·그룹 식별 정보입니다.
 */
export interface TabContextMenuState {
  x: number;
  y: number;
  viewId: string;
  groupId: string;
}

/**
 * Props for the {@link TabContextMenu} component.
 * @ko {@link TabContextMenu} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface TabContextMenuProps {
  menu: TabContextMenuState;
  views: Record<string, RedDokiaViewSpec>;
  controller: RedDokiaController;
  onCloseMenu: () => void;
  togglePinView: (viewId: string) => void;
  closeViewById: (viewId: string) => void;
  closeOtherViewsInGroup: (groupId: string, keepViewId: string) => void;
  closeViewsToRightInGroup?: (groupId: string, pivotViewId: string) => void;
  closeSavedViewsInGroup?: (groupId: string) => void;
  closeAllViewsInGroup?: (groupId: string) => void;
  localeStrings?: RedDokiaLocaleStrings;
  quickSplitGroup: (
    groupId: string,
    direction: LayoutOrientation,
    explicitViewId?: string
  ) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  onStartRenameView?: (viewId: string) => void;
  onPromotePreviewView?: (viewId: string) => void;
  isFloatingGroup?: boolean;
  isGroupLocked?: boolean;
  groupEdgeSlot?: EdgeSlot;
  groupTabCount?: number;
  groupViews?: string[];
  /**
   * Optional callback supplying custom host menu actions appended to the default tab menu.
   * @ko 기본 탭 컨텍스트 메뉴 하단에 추가할 호스트 정의 커스텀 메뉴 항목 생성 콜백입니다.
   */
  getTabContextMenuItems?: (
    props: RedDokiaTabContextMenuProps
  ) => RedDokiaTabContextMenuItem[];
}

/**
 * Accessible right-click context menu for tab management, splitting, floating/pop-out detachment, group locking, and custom host actions.
 * @ko 탭 고정·이름 변경·닫기, 그룹 분할, 플로팅·팝아웃 분리, 그룹 잠금 및 커스텀 액션을 제공하는 우클릭 컨텍스트 메뉴 컴포넌트입니다.
 *
 * @remarks
 * Automatically clamps its position to the viewport on mount via `useLayoutEffect` and supports full arrow-key/`Home`/`End`/`Escape` keyboard navigation.
 * @ko @remarks
 * 마운트 직후 `useLayoutEffect`에서 뷰포트 경계 내로 위치를 자동 보정하며, 방향키·`Home`·`End`·`Escape` 키보드 탐색을 지원합니다.
 *
 * @param props - Menu anchor state, target group metadata, and tab/group action callbacks.
 * @ko @param props - 메뉴 좌표 상태, 대상 그룹 메타데이터 및 탭·그룹 제어 콜백 속성입니다.
 * @returns Rendered context menu overlay element.
 * @ko @returns 렌더링된 컨텍스트 메뉴 오버레이 엘리먼트를 반환합니다.
 */
export function TabContextMenu({
  menu,
  views,
  controller,
  onCloseMenu,
  togglePinView,
  closeViewById,
  closeOtherViewsInGroup,
  closeViewsToRightInGroup,
  closeSavedViewsInGroup,
  closeAllViewsInGroup,
  localeStrings,
  quickSplitGroup,
  toggleMaximizeGroup,
  onStartRenameView,
  onPromotePreviewView,
  isFloatingGroup,
  isGroupLocked = false,
  groupEdgeSlot,
  groupTabCount,
  groupViews,
  getTabContextMenuItems
}: TabContextMenuProps) {
  const isFloating = isFloatingGroup ?? menu.groupId.startsWith('float-');
  const hasMultiTabs = (groupTabCount ?? groupViews?.length ?? 0) > 1;
  const viewSpec = views[menu.viewId];

  const isClosableTab = (id: string) => {
    const spec = views[id];
    return !spec?.pinned && spec?.closable !== false;
  };
  const pivotIdx = groupViews ? groupViews.indexOf(menu.viewId) : -1;
  const canCloseOthers = groupViews
    ? groupViews.some(id => id !== menu.viewId && isClosableTab(id))
    : hasMultiTabs;
  const canCloseToRight = groupViews
    ? pivotIdx >= 0 && groupViews.slice(pivotIdx + 1).some(isClosableTab)
    : hasMultiTabs;
  const canCloseSaved = groupViews
    ? groupViews.some(id => !views[id]?.dirty && isClosableTab(id))
    : true;
  const canCloseAll = groupViews ? groupViews.some(isClosableTab) : true;
  const customItems = getTabContextMenuItems
    ? getTabContextMenuItems({
        viewId: menu.viewId,
        viewSpec,
        groupId: menu.groupId,
        controller
      })
    : null;

  const menuDomRef = useRef<HTMLDivElement | null>(null);
  const [clampedPos, setClampedPos] = useState({ x: menu.x, y: menu.y });

  useLayoutEffect(() => {
    const el = menuDomRef.current;
    if (!el || typeof window === 'undefined') {
      setClampedPos({ x: menu.x, y: menu.y });
      return;
    }
    const nextPos = clampContextMenuPosition(
      menu.x,
      menu.y,
      el.offsetWidth || 240,
      el.offsetHeight || 300,
      window.innerWidth,
      window.innerHeight,
      8
    );
    setClampedPos(nextPos);
    const firstBtn = el.querySelector(
      'button:not(:disabled)'
    ) as HTMLButtonElement | null;
    firstBtn?.focus();
  }, [menu.x, menu.y, menu.viewId, menu.groupId]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onCloseMenu();
      return;
    }
    const el = menuDomRef.current;
    if (!el) return;
    const buttons = Array.from(
      el.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
    );
    if (buttons.length === 0) return;
    const curIdx = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      const next = curIdx >= 0 ? (curIdx + 1) % buttons.length : 0;
      buttons[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      const next =
        curIdx >= 0
          ? (curIdx - 1 + buttons.length) % buttons.length
          : buttons.length - 1;
      buttons[next]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      e.stopPropagation();
      buttons[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      buttons[buttons.length - 1]?.focus();
    }
  };

  return (
    <div
      ref={menuDomRef}
      role="menu"
      tabIndex={-1}
      onClick={e => e.stopPropagation()}
      onKeyDown={handleKeyDown}
      style={{
        position: 'fixed',
        top: clampedPos.y,
        left: clampedPos.x
      }}
      className="rd-context-menu"
    >
      {viewSpec?.preview && onPromotePreviewView && (
        <button
          type="button"
          onClick={() => {
            onPromotePreviewView(menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <Check className="rd-icon-sm rd-icon-teal" />
          <span>
            {localeStrings?.keepOpenPreview || '정규 탭으로 유지 (Keep Open)'}
          </span>
        </button>
      )}
      {onStartRenameView && viewSpec?.renamable !== false && (
        <button
          type="button"
          onClick={() => {
            onStartRenameView(menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <Pencil className="rd-icon-sm rd-icon-teal" />
          <span>
            {localeStrings?.renameTab || '탭 이름 변경 (Rename Tab)'}
          </span>
          <span className="rd-context-menu__shortcut">F2</span>
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          togglePinView(menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        {viewSpec?.pinned ? (
          <PinOff className="rd-icon-sm rd-icon-teal" />
        ) : (
          <Pin className="rd-icon-sm rd-icon-teal" />
        )}
        <span>
          {viewSpec?.pinned
            ? localeStrings?.unpinTab || '탭 고정 해제 (Unpin Tab)'
            : localeStrings?.pinTab || '탭 고정 (Pin Tab)'}
        </span>
      </button>
      {viewSpec?.closable !== false && !viewSpec?.pinned && (
        <button
          type="button"
          disabled={isGroupLocked}
          onClick={() => {
            closeViewById(menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item rd-context-menu__item--danger"
        >
          <X className="rd-icon-sm rd-icon-danger" />
          <span>{localeStrings?.closeTab || '탭 닫기 (Close)'}</span>
          <span className="rd-context-menu__shortcut">Del</span>
        </button>
      )}
      <button
        type="button"
        disabled={isGroupLocked || !canCloseOthers}
        onClick={() => {
          closeOtherViewsInGroup(menu.groupId, menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <XCircle className="rd-icon-sm rd-icon-muted" />
        <span>
          {localeStrings?.closeOtherTabs || '다른 탭 모두 닫기 (Close Others)'}
        </span>
      </button>
      {closeViewsToRightInGroup && (
        <button
          type="button"
          disabled={isGroupLocked || !canCloseToRight}
          onClick={() => {
            closeViewsToRightInGroup(menu.groupId, menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <ArrowRightToLine className="rd-icon-sm rd-icon-muted" />
          <span>
            {localeStrings?.closeTabsToRight ||
              '우측 탭 모두 닫기 (Close to the Right)'}
          </span>
        </button>
      )}
      {closeSavedViewsInGroup && (
        <button
          type="button"
          disabled={isGroupLocked || !canCloseSaved}
          onClick={() => {
            closeSavedViewsInGroup(menu.groupId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <CheckCircle2 className="rd-icon-sm rd-icon-muted" />
          <span>
            {localeStrings?.closeSavedTabs ||
              '저장된 탭 모두 닫기 (Close Saved)'}
          </span>
        </button>
      )}
      {closeAllViewsInGroup && (
        <button
          type="button"
          disabled={isGroupLocked || !canCloseAll}
          onClick={() => {
            closeAllViewsInGroup(menu.groupId);
            onCloseMenu();
          }}
          className="rd-context-menu__item rd-context-menu__item--danger"
        >
          <Trash2 className="rd-icon-sm rd-icon-danger" />
          <span>
            {localeStrings?.closeAllTabs ||
              '이 그룹의 모든 탭 닫기 (Close All)'}
          </span>
        </button>
      )}
      <div className="rd-divider-h" />
      <button
        type="button"
        disabled={isGroupLocked}
        onClick={() => {
          quickSplitGroup(menu.groupId, 'horizontal', menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <Columns className="rd-icon-sm rd-icon-teal" />
        <span>{localeStrings?.splitRightMove || '우측으로 분할 이동'}</span>
      </button>
      <button
        type="button"
        disabled={isGroupLocked}
        onClick={() => {
          quickSplitGroup(menu.groupId, 'vertical', menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <Rows className="rd-icon-sm rd-icon-teal" />
        <span>{localeStrings?.splitDownMove || '하단으로 분할 이동'}</span>
      </button>
      <div className="rd-divider-h" />
      {isFloating ? (
        <>
          <button
            type="button"
            onClick={() => {
              controller.openView(menu.viewId);
              onCloseMenu();
            }}
            className="rd-context-menu__item"
          >
            <AppWindow className="rd-icon-sm rd-icon-teal" />
            <span>
              {localeStrings?.redockToGrid || '그리드로 다시 도킹 (Re-dock)'}
            </span>
          </button>
          {hasMultiTabs && (
            <button
              type="button"
              onClick={() => {
                controller.redockFloatingGroup(menu.groupId);
                onCloseMenu();
              }}
              className="rd-context-menu__item"
            >
              <Layers className="rd-icon-sm rd-icon-teal" />
              <span>
                {localeStrings?.redockGroupToGrid ||
                  '이 플로팅 창 전체 그리드로 도킹 (Re-dock All)'}
              </span>
            </button>
          )}
        </>
      ) : (
        <>
          <button
            type="button"
            disabled={isGroupLocked}
            onClick={() => {
              controller.floatView(menu.viewId);
              onCloseMenu();
            }}
            className="rd-context-menu__item"
          >
            <AppWindow className="rd-icon-sm rd-icon-amber" />
            <span>
              {localeStrings?.floatWindow || '플로팅 창으로 분리 (Float)'}
            </span>
          </button>
          {hasMultiTabs && (
            <button
              type="button"
              disabled={isGroupLocked}
              onClick={() => {
                controller.floatGroup(menu.groupId);
                onCloseMenu();
              }}
              className="rd-context-menu__item"
            >
              <Layers className="rd-icon-sm rd-icon-amber" />
              <span>
                {localeStrings?.floatGroupWindow ||
                  '이 그룹 전체 플로팅 창으로 분리 (Float Group)'}
              </span>
            </button>
          )}
        </>
      )}
      <button
        type="button"
        disabled={isGroupLocked}
        onClick={() => {
          controller.popoutView(menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <ExternalLink className="rd-icon-sm rd-icon-emerald" />
        <span>
          {localeStrings?.popoutWindow || '새 브라우저 창으로 팝아웃 (Pop-out)'}
        </span>
      </button>
      {hasMultiTabs && (
        <button
          type="button"
          disabled={isGroupLocked}
          onClick={() => {
            controller.popoutGroup(menu.groupId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <ExternalLink className="rd-icon-sm rd-icon-emerald" />
          <span>
            {localeStrings?.popoutGroupWindow ||
              '이 그룹 전체 팝아웃 창으로 분리 (Pop-out Group)'}
          </span>
        </button>
      )}
      {!isFloating && groupEdgeSlot && (
        <button
          type="button"
          onClick={() => {
            controller.toggleEdgeSlotDrawer(groupEdgeSlot);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <Layers className="rd-icon-sm rd-icon-teal" />
          <span>
            {controller.isEdgeSlotDrawer(groupEdgeSlot)
              ? localeStrings?.switchToDockedMode ||
                '그리드 고정 도킹 모드로 전환'
              : localeStrings?.switchToDrawerMode ||
                'Slide-Over 드로어 모드로 전환'}
          </span>
        </button>
      )}
      {!isFloating && typeof controller.setGroupOptions === 'function' && (
        <button
          type="button"
          onClick={() => {
            controller.setGroupOptions(menu.groupId, {
              locked: !isGroupLocked
            });
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          {isGroupLocked ? (
            <Unlock className="rd-icon-sm rd-icon-amber" />
          ) : (
            <Lock className="rd-icon-sm rd-icon-amber" />
          )}
          <span>
            {isGroupLocked
              ? localeStrings?.unlockGroup || '그룹 잠금 해제 (Unlock Group)'
              : localeStrings?.lockGroup || '그룹 잠금 (Lock Group)'}
          </span>
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          if (isFloating) {
            controller.toggleFloatingMaximize(menu.groupId);
          } else {
            toggleMaximizeGroup(menu.groupId);
          }
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <Maximize2 className="rd-icon-sm rd-icon-accent" />
        <span>
          {localeStrings?.maximizeRestoreGroup || '그룹 최대화 / 복원'}
        </span>
        {!isFloating && (
          <span className="rd-context-menu__shortcut">Shift+Esc</span>
        )}
      </button>

      {customItems && customItems.length > 0 && (
        <>
          <div className="rd-divider-h" />
          {customItems.map(item => (
            <React.Fragment key={item.id}>
              {item.dividerBefore && <div className="rd-divider-h" />}
              <button
                type="button"
                onClick={() => {
                  item.action();
                  onCloseMenu();
                }}
                className={`rd-context-menu__item ${
                  item.danger ? 'rd-context-menu__item--danger' : ''
                }`}
              >
                {item.icon ? (
                  <ViewIcon
                    name={item.icon}
                    className={`rd-icon-sm ${
                      item.danger ? 'rd-icon-danger' : 'rd-icon-teal'
                    }`}
                  />
                ) : (
                  <span className="rd-icon-sm" />
                )}
                <span className="rd-truncate">{item.label}</span>
              </button>
            </React.Fragment>
          ))}
        </>
      )}
    </div>
  );
}
