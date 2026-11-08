import React from 'react';
import { Columns, ExternalLink, Maximize2, Pin, Rows, X } from 'lucide-react';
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
        left: menu.x,
        backgroundColor: 'var(--rd-panel-bg, #25262A)',
        borderColor: 'var(--rd-border, #393B40)',
        color: 'var(--rd-text-main, #DFE1E5)'
      }}
      className="ws-themed-popover z-50 w-52 rounded-lg border shadow-2xl py-1 text-xs"
    >
      <button
        type="button"
        onClick={() => {
          togglePinView(menu.viewId);
          onCloseMenu();
        }}
        className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
      >
        <Pin className="w-3.5 h-3.5 text-[#00CDD7]" />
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
          className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
        >
          <X className="w-3.5 h-3.5 text-rose-400" />
          <span>탭 닫기 (Close)</span>
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          closeOtherViewsInGroup(menu.groupId, menu.viewId);
          onCloseMenu();
        }}
        className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
      >
        <X className="w-3.5 h-3.5 ws-themed-muted" />
        <span>다른 탭 모두 닫기</span>
      </button>
      <div
        style={{ borderColor: 'var(--rd-border, #393B40)' }}
        className="my-1 border-t"
      />
      <button
        type="button"
        onClick={() => {
          quickSplitGroup(menu.groupId, 'horizontal', menu.viewId);
          onCloseMenu();
        }}
        className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
      >
        <Columns className="w-3.5 h-3.5 text-[#00CDD7]" />
        <span>우측으로 분할 이동</span>
      </button>
      <button
        type="button"
        onClick={() => {
          quickSplitGroup(menu.groupId, 'vertical', menu.viewId);
          onCloseMenu();
        }}
        className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
      >
        <Rows className="w-3.5 h-3.5 text-[#00CDD7]" />
        <span>하단으로 분할 이동</span>
      </button>
      <div
        style={{ borderColor: 'var(--rd-border, #393B40)' }}
        className="my-1 border-t"
      />
      {menu.groupId.startsWith('float-') ? (
        <button
          type="button"
          onClick={() => {
            controller.openView(menu.viewId);
            onCloseMenu();
          }}
          className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#00CDD7]" />
          <span>그리드로 다시 도킹 (Re-dock to Grid)</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            controller.floatView(menu.viewId);
            onCloseMenu();
          }}
          className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
        >
          <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
          <span>플로팅 창으로 분리 (Float)</span>
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          controller.popoutView(menu.viewId);
          onCloseMenu();
        }}
        className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
      >
        <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
        <span>새 브라우저 창으로 팝아웃 (Pop-out)</span>
      </button>
      {!menu.groupId.startsWith('float-') && (
        <button
          type="button"
          onClick={() => {
            toggleMaximizeGroup(menu.groupId);
            onCloseMenu();
          }}
          className="w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20"
        >
          <Maximize2 className="w-3.5 h-3.5 text-[#3574F0]" />
          <span>그룹 최대화 / 복원</span>
        </button>
      )}

      {customItems && customItems.length > 0 && (
        <>
          <div
            style={{ borderColor: 'var(--rd-border, #393B40)' }}
            className="my-1 border-t"
          />
          {customItems.map(item => (
            <React.Fragment key={item.id}>
              {item.dividerBefore && (
                <div
                  style={{ borderColor: 'var(--rd-border, #393B40)' }}
                  className="my-1 border-t"
                />
              )}
              <button
                type="button"
                onClick={() => {
                  (item.action || item.onClick)?.();
                  onCloseMenu();
                }}
                className={`w-full px-3 py-1.5 text-left flex items-center gap-2 hover:bg-[#3574F0]/20 ${
                  item.danger ? 'text-rose-400' : ''
                }`}
              >
                {item.icon ? (
                  <ViewIcon
                    name={item.icon}
                    className={`w-3.5 h-3.5 ${
                      item.danger ? 'text-rose-400' : 'text-[#00CDD7]'
                    }`}
                  />
                ) : (
                  <span className="w-3.5 h-3.5" />
                )}
                <span className="truncate">{item.label}</span>
              </button>
            </React.Fragment>
          ))}
        </>
      )}
    </div>
  );
}
