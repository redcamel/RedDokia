import React from 'react';
import {
  Check,
  ChevronDown,
  GripVertical,
  Minimize2,
  Pin,
  X
} from 'lucide-react';
import type {
  GroupNode,
  Rect,
  RedDokiaController,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../types';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';
import { ViewIcon } from './ViewIcon';
import type { TabContextMenuState } from './TabContextMenu';

export interface GridGroupViewProps {
  groupRect: Rect & { node: GroupNode; collapsed: boolean };
  isMaximized: boolean;
  views: Record<string, RedDokiaViewSpec>;
  activeTheme: RedDokiaTheme;
  openOverflowGroupId: string | null;
  setOpenOverflowGroupId: React.Dispatch<React.SetStateAction<string | null>>;
  controller: RedDokiaController;
  groupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  tabListDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  onActivateGroup: (groupId: string) => void;
  onActivateTab: (groupId: string, viewId: string) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  toggleGroupCollapse: (groupId: string) => void;
  togglePinView: (viewId: string) => void;
  closeViewById: (viewId: string) => void;
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
  startDockDragSession: (
    e: React.PointerEvent<HTMLElement>,
    viewId: string,
    sourceGroupId: string,
    isGroupDrag?: boolean
  ) => void;
  handleTabPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    viewId: string,
    sourceGroupId: string
  ) => void;
  setTabContextMenu: React.Dispatch<
    React.SetStateAction<TabContextMenuState | null>
  >;
  renderGroupHeaderActions?: (context: {
    group: GroupNode;
    activeViewId: string | null;
    activeViewSpec?: RedDokiaViewSpec;
    controller: RedDokiaController;
  }) => React.ReactNode;
  renderEmptyCenter?: (context: {
    controller: RedDokiaController;
  }) => React.ReactNode;
}

/**
 * SPEC 16 & SPEC 17: 그리드 탭 그룹 크롬 및 다중 탭 헤더 바 컴포넌트
 */
export const GridGroupView: React.FC<GridGroupViewProps> = ({
  groupRect,
  isMaximized,
  views,
  activeTheme,
  openOverflowGroupId,
  setOpenOverflowGroupId,
  controller,
  groupDomRefs,
  tabListDomRefs,
  onActivateGroup,
  onActivateTab,
  toggleMaximizeGroup,
  toggleGroupCollapse,
  togglePinView,
  closeViewById,
  openViewInDocumentGroup,
  startDockDragSession,
  handleTabPointerDown,
  setTabContextMenu,
  renderGroupHeaderActions,
  renderEmptyCenter
}) => {
  const group = groupRect.node;

  return (
    <section
      ref={el => {
        groupDomRefs.current[group.id] = el;
      }}
      onClick={() => onActivateGroup(group.id)}
      style={{
        position: 'absolute',
        top: groupRect.top,
        left: groupRect.left,
        width: groupRect.width,
        height: groupRect.height,
        display: groupRect.collapsed ? 'none' : 'flex'
      }}
      className="ws-themed-group flex-col border overflow-hidden shadow-md"
    >
      <div
        style={{ height: TAB_HEADER_HEIGHT }}
        onDoubleClick={() => toggleMaximizeGroup(group.id)}
        onWheel={e => {
          if (e.deltaY !== 0) {
            e.currentTarget.scrollLeft += e.deltaY;
          }
        }}
        className="ws-themed-tabbar border-b flex items-center justify-between px-2 gap-1.5 shrink-0 relative select-none"
      >
        <div className="flex items-end h-full gap-1 min-w-0 flex-1 overflow-hidden pt-1">
          {/* SPEC 08: 그룹 통째 드래그 & 맞바꾸기(Swap) 핸들 */}
          {group.views.length > 0 && (
            <div
              onPointerDown={e => {
                if (e.button !== 0) return;
                e.stopPropagation();
                startDockDragSession(
                  e,
                  group.activeViewId || group.views[0],
                  group.id,
                  true
                );
              }}
              title="드래그하여 이 그룹 전체 이동 또는 다른 그룹과 위치 맞바꾸기 (Group Drag & Swap)"
              className="w-6 h-6 mb-1 rounded-[5px] flex items-center justify-center hover:bg-[var(--rd-border)]/60 ws-themed-muted opacity-60 hover:opacity-100 cursor-grab active:cursor-grabbing shrink-0 transition-opacity"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </div>
          )}

          <div
            ref={el => {
              tabListDomRefs.current[group.id] = el;
            }}
            role="tablist"
            aria-label={group.id}
            className="flex items-end h-full gap-0.5 min-w-0 overflow-x-auto no-scrollbar"
          >
            {group.views.map((vId, idx) => {
              const v = views[vId];
              const active = group.activeViewId === vId;
              return (
                <div
                  key={vId}
                  id={`reddokia-tab-${vId}`}
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls={`reddokia-panel-${vId}`}
                  data-reddokia-tab="true"
                  data-reddokia-tab-id={vId}
                  onPointerDown={e => handleTabPointerDown(e, vId, group.id)}
                  onKeyDown={e => {
                    const count = group.views.length;
                    if (count === 0) return;
                    let nextIdx = -1;
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                      nextIdx = (idx + 1) % count;
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                      nextIdx = (idx - 1 + count) % count;
                    } else if (e.key === 'Home') {
                      nextIdx = 0;
                    } else if (e.key === 'End') {
                      nextIdx = count - 1;
                    } else if (
                      e.key === 'Delete' &&
                      v?.closable !== false &&
                      !v?.pinned
                    ) {
                      e.preventDefault();
                      e.stopPropagation();
                      closeViewById(vId);
                      return;
                    }
                    if (nextIdx !== -1) {
                      e.preventDefault();
                      e.stopPropagation();
                      const nextViewId = group.views[nextIdx];
                      if (nextViewId) {
                        onActivateTab(group.id, nextViewId);
                        const listEl = tabListDomRefs.current[group.id];
                        const nextEl = listEl?.querySelector(
                          `[data-reddokia-tab-id="${nextViewId}"]`
                        ) as HTMLElement | null;
                        nextEl?.focus();
                      }
                    }
                  }}
                  onContextMenu={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    setTabContextMenu({
                      x: e.clientX,
                      y: e.clientY,
                      viewId: vId,
                      groupId: group.id
                    });
                  }}
                  onClick={e => {
                    e.stopPropagation();
                    onActivateTab(group.id, vId);
                  }}
                  title="드래그하여 도킹/순서 변경 · 휠클릭 닫기 · 우클릭 메뉴"
                  className={`group/tab h-8 pl-3 pr-2 rounded-t-[6px] flex items-center gap-2 text-[12.5px] cursor-pointer active:cursor-grabbing border-t-2 shrink-0 transition-colors ${
                    active ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  <ViewIcon
                    name={v?.icon}
                    className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                      active ? 'opacity-100' : 'opacity-75 group-hover/tab:opacity-100'
                    }`}
                  />
                  <span className="truncate max-w-[168px]">
                    {v?.title || vId}
                  </span>
                  {v?.badge !== undefined && (
                    <span className="rd-tab-badge px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-mono font-semibold leading-none shrink-0">
                      {v.badge}
                    </span>
                  )}
                  {v?.pinned ? (
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        togglePinView(vId);
                      }}
                      title="고정됨 (클릭하여 고정 해제)"
                      className="w-5 h-5 -mr-0.5 rounded-[5px] text-[var(--rd-accent-teal)] hover:bg-[var(--rd-border)]/60 flex items-center justify-center transition-colors"
                    >
                      <Pin className="w-3 h-3" />
                    </button>
                  ) : v?.dirty ? (
                    v?.closable !== false ? (
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          closeViewById(vId);
                        }}
                        title="저장되지 않은 변경사항 (클릭하여 닫기)"
                        className="w-5 h-5 -mr-0.5 rounded-[5px] hover:bg-[var(--rd-border)]/60 flex items-center justify-center transition-colors"
                      >
                        <span className="w-2 h-2 rounded-full bg-[var(--rd-accent-teal)] group-hover/tab:hidden" />
                        <X className="w-3.5 h-3.5 hidden group-hover/tab:block opacity-80 hover:opacity-100" />
                      </button>
                    ) : (
                      <span
                        title="저장되지 않은 변경사항"
                        className="w-5 h-5 -mr-0.5 flex items-center justify-center"
                      >
                        <span className="w-2 h-2 rounded-full bg-[var(--rd-accent-teal)]" />
                      </span>
                    )
                  ) : (
                    v?.closable !== false && (
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          closeViewById(vId);
                        }}
                        title="탭 닫기"
                        className={`w-5 h-5 -mr-0.5 rounded-[5px] flex items-center justify-center hover:bg-[var(--rd-border)]/70 transition-all ${
                          active
                            ? 'opacity-70 hover:opacity-100'
                            : 'opacity-0 group-hover/tab:opacity-65 hover:!opacity-100'
                        }`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          onDoubleClick={e => e.stopPropagation()}
          className="flex items-center gap-1 shrink-0 pl-1.5"
        >
          {/* SPEC 07: 다중 탭 목록 오버플로우 드롭다운(▾) */}
          {group.views.length > 1 && (
            <div className="relative">
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  setOpenOverflowGroupId(prev =>
                    prev === group.id ? null : group.id
                  );
                }}
                title="열려 있는 전체 탭 목록 보기"
                className="h-6 px-1.5 rounded-[5px] hover:bg-[var(--rd-border)]/60 ws-themed-muted flex items-center gap-0.5 font-mono text-[11px] transition-colors"
              >
                <span>{group.views.length}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {openOverflowGroupId === group.id && (
                <div
                  onClick={e => e.stopPropagation()}
                  className="ws-themed-popover absolute right-0 top-7 min-w-[220px] rounded-xl border shadow-2xl p-1.5 z-50 text-[12.5px]"
                >
                  {group.views.map(vId => {
                    const spec = views[vId];
                    const isAct = group.activeViewId === vId;
                    return (
                      <div
                        key={vId}
                        onClick={() => {
                          openViewInDocumentGroup(vId, group.id);
                          setOpenOverflowGroupId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-[6px] flex items-center justify-between gap-2 hover:bg-[var(--rd-accent)]/15 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <ViewIcon
                            name={spec?.icon}
                            className="w-3.5 h-3.5 text-[var(--rd-accent)] shrink-0"
                          />
                          <span
                            className={`truncate ${
                              isAct ? 'font-semibold' : ''
                            }`}
                          >
                            {spec?.title || vId}
                          </span>
                          {spec?.dirty && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--rd-accent-teal)] shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {isAct && (
                            <Check className="w-3.5 h-3.5 text-[var(--rd-accent-teal)]" />
                          )}
                          {spec?.closable !== false && !spec?.pinned && (
                            <button
                              type="button"
                              onClick={e => {
                                e.stopPropagation();
                                closeViewById(vId);
                              }}
                              className="w-5 h-5 rounded-[4px] flex items-center justify-center hover:bg-rose-500/20 ws-themed-muted hover:text-rose-400 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {renderGroupHeaderActions &&
            renderGroupHeaderActions({
              group,
              activeViewId: group.activeViewId,
              activeViewSpec: group.activeViewId
                ? views[group.activeViewId]
                : undefined,
              controller
            })}
          {!group.isCenterRootGroup && !isMaximized && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                toggleGroupCollapse(group.id);
              }}
              className="w-6 h-6 rounded-[5px] flex items-center justify-center hover:bg-[var(--rd-border)]/60 ws-themed-muted transition-colors"
              title="패널 접기"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
      {group.views.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          {renderEmptyCenter ? (
            renderEmptyCenter({
              controller
            })
          ) : (
            <div className="ws-themed-popover max-w-md w-full p-5 rounded-2xl border space-y-3">
              <div className="text-sm font-bold">
                모든 문서를 닫아도 중앙 컨텐츠 공간은 항상 유지됩니다
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
