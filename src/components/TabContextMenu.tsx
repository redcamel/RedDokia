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
} from '../types';
import { ViewIcon } from './ViewIcon';

/**
 * SPEC 53: 컨텍스트 메뉴가 브라우저 뷰포트 우측/하단 바깥으로 잘리지 않도록 좌표를 클램핑하는 순수 함수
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

export interface TabContextMenuState {
  x: number;
  y: number;
  viewId: string;
  groupId: string;
}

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
  getTabContextMenuItems?: (
    props: RedDokiaTabContextMenuProps
  ) => RedDokiaTabContextMenuItem[];
}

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
