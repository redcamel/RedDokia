import React from 'react';
import {
  Check,
  Columns,
  ExternalLink,
  Maximize2,
  Pencil,
  Pin,
  Rows,
  X
} from 'lucide-react';
import type {
  LayoutOrientation,
  RedDokiaController,
  RedDokiaTabContextMenuItem,
  RedDokiaTabContextMenuProps,
  RedDokiaViewSpec
} from '../types';
import { ViewIcon } from './ViewIcon';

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
  quickSplitGroup: (
    groupId: string,
    direction: LayoutOrientation,
    explicitViewId?: string
  ) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  onStartRenameView?: (viewId: string) => void;
  onPromotePreviewView?: (viewId: string) => void;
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
  quickSplitGroup,
  toggleMaximizeGroup,
  onStartRenameView,
  onPromotePreviewView,
  getTabContextMenuItems
}: TabContextMenuProps) {
  const viewSpec = views[menu.viewId];
  const customItems = getTabContextMenuItems
    ? getTabContextMenuItems({
        viewId: menu.viewId,
        viewSpec,
        groupId: menu.groupId,
        controller
      })
    : null;

  return (
    <div
      onClick={e => e.stopPropagation()}
      style={{
        position: 'fixed',
        top: menu.y,
        left: menu.x
      }}
      className="ws-themed-popover rd-context-menu"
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
          <span>정규 탭으로 유지 (Keep Open)</span>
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
          <span>탭 이름 변경 (Rename Tab)</span>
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
        <Pin className="rd-icon-sm rd-icon-teal" />
        <span>
          {viewSpec?.pinned
            ? '탭 고정 해제 (Unpin Tab)'
            : '탭 고정 (Pin Tab)'}
        </span>
      </button>
      {viewSpec?.closable !== false && !viewSpec?.pinned && (
        <button
          type="button"
          onClick={() => {
            closeViewById(menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item rd-context-menu__item--danger"
        >
          <X className="rd-icon-sm rd-icon-danger" />
          <span>탭 닫기 (Close)</span>
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          closeOtherViewsInGroup(menu.groupId, menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <X className="rd-icon-sm ws-themed-muted" />
        <span>다른 탭 모두 닫기</span>
      </button>
      <div className="rd-divider-h" />
      <button
        type="button"
        onClick={() => {
          quickSplitGroup(menu.groupId, 'horizontal', menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <Columns className="rd-icon-sm rd-icon-teal" />
        <span>우측으로 분할 이동</span>
      </button>
      <button
        type="button"
        onClick={() => {
          quickSplitGroup(menu.groupId, 'vertical', menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <Rows className="rd-icon-sm rd-icon-teal" />
        <span>하단으로 분할 이동</span>
      </button>
      <div className="rd-divider-h" />
      {menu.groupId.startsWith('float-') ? (
        <button
          type="button"
          onClick={() => {
            controller.openView(menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <ExternalLink className="rd-icon-sm rd-icon-teal" />
          <span>그리드로 다시 도킹 (Re-dock)</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            controller.floatView(menu.viewId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <ExternalLink className="rd-icon-sm rd-icon-amber" />
          <span>플로팅 창으로 분리 (Float)</span>
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          controller.popoutView(menu.viewId);
          onCloseMenu();
        }}
        className="rd-context-menu__item"
      >
        <ExternalLink className="rd-icon-sm rd-icon-emerald" />
        <span>새 브라우저 창으로 팝아웃 (Pop-out)</span>
      </button>
      {!menu.groupId.startsWith('float-') && (
        <button
          type="button"
          onClick={() => {
            toggleMaximizeGroup(menu.groupId);
            onCloseMenu();
          }}
          className="rd-context-menu__item"
        >
          <Maximize2 className="rd-icon-sm rd-icon-accent" />
          <span>그룹 최대화 / 복원</span>
        </button>
      )}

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
