import React, { useEffect, useState } from 'react';
import {
  AppWindow,
  Check,
  ChevronDown,
  Columns,
  GripVertical,
  Layers,
  Lock,
  Maximize2,
  Minimize2,
  Minus,
  Pin,
  Rows,
  X
} from 'lucide-react';
import type {
  GroupGeometry,
  GroupNode,
  LayoutOrientation,
  RedDokiaController,
  RedDokiaLocaleStrings,
  RedDokiaTabRenderProps,
  RedDokiaViewSpec
} from '../types';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';
import { syncTabListScrollIndicators } from '../core/tabScrollErgonomics';
import { ViewIcon } from './ViewIcon';
import type { TabContextMenuState } from './TabContextMenu';

export interface GridGroupViewProps {
  groupRect: GroupGeometry;
  isMaximized: boolean;
  isActiveGroup?: boolean;
  views: Record<string, RedDokiaViewSpec>;
  openOverflowGroupId: string | null;
  setOpenOverflowGroupId: React.Dispatch<React.SetStateAction<string | null>>;
  renamingViewId: string | null;
  setRenamingViewId: React.Dispatch<React.SetStateAction<string | null>>;
  onCommitRenameView: (viewId: string, newTitle: string) => void;
  onPromotePreviewView: (viewId: string) => void;
  controller: RedDokiaController;
  groupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  tabListDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  onActivateGroup: (groupId: string) => void;
  onActivateTab: (groupId: string, viewId: string) => void;
  quickSplitGroup?: (
    groupId: string,
    direction: LayoutOrientation,
    explicitViewId?: string
  ) => void;
  showGroupHeaderActions?: boolean;
  localeStrings?: RedDokiaLocaleStrings;
  toggleMaximizeGroup: (groupId?: string) => void;
  toggleGroupCollapse: (groupId: string) => void;
  togglePinView: (viewId: string) => void;
  closeViewById: (viewId: string) => void;
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
  floatView?: (viewId: string) => void;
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
  onDrawerResizePointerDown?: (
    e: React.PointerEvent<HTMLDivElement>,
    groupRect: GroupGeometry
  ) => void;
  setTabContextMenu: React.Dispatch<
    React.SetStateAction<TabContextMenuState | null>
  >;
  renderTab?: (props: RedDokiaTabRenderProps) => React.ReactNode;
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

const TabRenderHost: React.FC<{
  renderTab: (props: RedDokiaTabRenderProps) => React.ReactNode;
  tabProps: RedDokiaTabRenderProps;
}> = ({ renderTab, tabProps }) => <>{renderTab(tabProps)}</>;

/**
 * SPEC 16, SPEC 17, SPEC 33, SPEC 34, SPEC 61: 그리드 탭 그룹 크롬, Headerless 모드, 인라인 탭 이름 변경, 프리뷰 탭, Slide-Over 드로어 헤더 컴포넌트
 */
export const GridGroupView: React.FC<GridGroupViewProps> = ({
  groupRect,
  isMaximized,
  isActiveGroup = false,
  views,
  openOverflowGroupId,
  setOpenOverflowGroupId,
  renamingViewId,
  setRenamingViewId,
  onCommitRenameView,
  onPromotePreviewView,
  controller,
  groupDomRefs,
  tabListDomRefs,
  onActivateGroup,
  onActivateTab,
  quickSplitGroup,
  showGroupHeaderActions = true,
  localeStrings,
  toggleMaximizeGroup,
  toggleGroupCollapse,
  togglePinView,
  closeViewById,
  openViewInDocumentGroup,
  floatView,
  startDockDragSession,
  handleTabPointerDown,
  onDrawerResizePointerDown,
  setTabContextMenu,
  renderTab,
  renderGroupHeaderActions,
  renderEmptyCenter
}) => {
  const group = groupRect.node;
  const isDrawer = Boolean(groupRect.drawer);
  const showHeader = group.showHeader !== false;
  const [renameDraft, setRenameDraft] = useState('');

  useEffect(() => {
    if (renamingViewId && group.views.includes(renamingViewId)) {
      setRenameDraft(views[renamingViewId]?.title || renamingViewId);
    }
  }, [renamingViewId, group.views, views]);

  const isOverflowOpen = openOverflowGroupId === group.id;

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
      className={`ws-themed-group rd-group ${isDrawer ? 'rd-group--drawer' : ''} ${
        isActiveGroup ? 'rd-group--active' : ''
      }`}
    >
      {isDrawer && (
        <div
          style={{ zIndex: 28 }}
          className="ws-themed-group rd-drawer__chrome"
          aria-hidden="true"
        />
      )}
      {showHeader && (
      <div
        style={{
          height: TAB_HEADER_HEIGHT,
          zIndex: isOverflowOpen ? 310 : isDrawer ? 30 : undefined
        }}
        onDoubleClick={() => toggleMaximizeGroup(group.id)}
        onWheel={e => {
          const listEl = tabListDomRefs.current[group.id];
          if (listEl && e.deltaY !== 0) {
            listEl.scrollLeft += e.deltaY;
            syncTabListScrollIndicators(listEl);
          }
        }}
        className="ws-themed-tabbar rd-tabbar"
      >
        <div className="rd-tabbar__left">
          {group.views.length > 0 && !group.locked && (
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
              title={
                localeStrings?.groupDragTooltip ||
                '드래그하여 이 그룹 전체 이동 또는 다른 그룹과 위치 맞바꾸기 (Group Drag & Swap)'
              }
              className="rd-tabbar__grip ws-themed-muted"
            >
              <GripVertical className="rd-icon-sm" />
            </div>
          )}

          {isDrawer && (
            <span className="rd-mode-pill">DRAWER</span>
          )}
          {group.locked && (
            <span
              title={
                localeStrings?.lockedGroupTooltip ||
                '외부 탭 드롭 잠금 활성화됨 (Locked Group)'
              }
              className="rd-mode-pill rd-mode-pill--locked"
            >
              <Lock className="rd-icon-xs" />
              <span>LOCKED</span>
            </span>
          )}

          <div
            ref={el => {
              tabListDomRefs.current[group.id] = el;
              syncTabListScrollIndicators(el);
            }}
            onScroll={e => syncTabListScrollIndicators(e.currentTarget)}
            role="tablist"
            aria-label={group.id}
            className="rd-tablist-scroll"
          >
            {group.views.map((vId, idx) => {
              const v = views[vId];
              const active = group.activeViewId === vId;
              const isPreview = Boolean(v?.preview);
              const isRenaming = renamingViewId === vId;

              const defaultTabNode = (
                <>
                  <ViewIcon
                    name={v?.icon}
                    className="rd-tab__icon"
                  />
                  {isRenaming ? (
                    <input
                      type="text"
                      value={renameDraft}
                      autoFocus
                      onFocus={e => e.currentTarget.select()}
                      onClick={e => e.stopPropagation()}
                      onDoubleClick={e => e.stopPropagation()}
                      onChange={e => setRenameDraft(e.target.value)}
                      onBlur={() => {
                        onCommitRenameView(vId, renameDraft);
                      }}
                      onKeyDown={e => {
                        e.stopPropagation();
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          onCommitRenameView(vId, renameDraft);
                        } else if (e.key === 'Escape') {
                          e.preventDefault();
                          setRenamingViewId(null);
                        }
                      }}
                      style={{
                        width: `${Math.max(
                          88,
                          Math.min(184, renameDraft.length * 7.5 + 22)
                        )}px`
                      }}
                      className="rd-tab__rename-input"
                    />
                  ) : (
                    <span
                      className={`rd-tab__title ${
                        isPreview ? 'rd-tab__title--preview' : ''
                      }`}
                    >
                      {v?.title || vId}
                    </span>
                  )}
                  {v?.badge !== undefined && v.badge !== '' && (
                    <span className="rd-tab-badge">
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
                      title={
                        localeStrings?.pinnedTooltip ||
                        '고정됨 (클릭하여 고정 해제)'
                      }
                      className="rd-tab__btn rd-tab__btn--pin"
                    >
                      <Pin className="rd-icon-xs" />
                    </button>
                  ) : v?.dirty ? (
                    v?.closable !== false && !group.locked ? (
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          closeViewById(vId);
                        }}
                        title={
                          localeStrings?.dirtyClosableTooltip ||
                          '저장되지 않은 변경사항 (클릭하여 닫기)'
                        }
                        className="rd-tab__btn rd-tab__btn--dirty"
                      >
                        <span className="rd-tab__dirty-dot" />
                        <X className="rd-tab__dirty-close-icon" />
                      </button>
                    ) : (
                      <span
                        title={
                          localeStrings?.dirtyTooltip ||
                          '저장되지 않은 변경사항'
                        }
                        className="rd-tab__btn"
                      >
                        <span className="rd-tab__dirty-dot" />
                      </span>
                    )
                  ) : (
                    v?.closable !== false &&
                    !group.locked && (
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          closeViewById(vId);
                        }}
                        title={localeStrings?.closeTabTooltip || '탭 닫기'}
                        className="rd-tab__btn rd-tab__btn--close"
                      >
                        <X className="rd-icon-sm" />
                      </button>
                    )
                  )}
                </>
              );

              const tabRenderProps: RedDokiaTabRenderProps = {
                viewId: vId,
                viewSpec: v,
                group,
                groupId: group.id,
                isActive: active,
                isPreview,
                isRenaming,
                defaultTab: defaultTabNode,
                startRename: () => setRenamingViewId(vId),
                close: () => closeViewById(vId),
                togglePin: () => togglePinView(vId),
                controller
              };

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
                  data-reddokia-preview={isPreview ? 'true' : undefined}
                  onPointerDown={e => handleTabPointerDown(e, vId, group.id)}
                  onDoubleClick={e => {
                    e.stopPropagation();
                    if (isPreview) {
                      onPromotePreviewView(vId);
                    } else if (v?.renamable) {
                      setRenamingViewId(vId);
                    }
                  }}
                  onKeyDown={e => {
                    if (isRenaming) return;
                    if (e.key === 'F2' && v?.renamable !== false) {
                      e.preventDefault();
                      e.stopPropagation();
                      setRenamingViewId(vId);
                      return;
                    }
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
                      !group.locked &&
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
                  title={
                    isPreview
                      ? localeStrings?.previewTabTooltip ||
                        '프리뷰 탭 (더블클릭하여 정규 탭으로 유지 · 우클릭 메뉴)'
                      : localeStrings?.tabDragTooltip ||
                        '드래그하여 도킹/순서 변경 · 휠클릭 닫기 · 우클릭 메뉴'
                  }
                  className={`rd-tab ${active ? 'rd-tab--active' : ''}`}
                >
                  {renderTab ? (
                    <TabRenderHost
                      renderTab={renderTab}
                      tabProps={tabRenderProps}
                    />
                  ) : (
                    defaultTabNode
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          onDoubleClick={e => e.stopPropagation()}
          className="rd-tabbar__actions"
        >
          {group.views.length > 1 && (
            <div
              onKeyDown={e => {
                if (openOverflowGroupId !== group.id) return;
                if (e.key === 'Escape') {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenOverflowGroupId(null);
                  return;
                }
                const items = Array.from(
                  e.currentTarget.querySelectorAll<HTMLElement>(
                    '[role="menuitem"]'
                  )
                );
                if (items.length === 0) return;
                const curIdx = items.indexOf(
                  document.activeElement as HTMLElement
                );
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  e.stopPropagation();
                  const next = curIdx >= 0 ? (curIdx + 1) % items.length : 0;
                  items[next]?.focus();
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  e.stopPropagation();
                  const next =
                    curIdx >= 0
                      ? (curIdx - 1 + items.length) % items.length
                      : items.length - 1;
                  items[next]?.focus();
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  e.stopPropagation();
                  items[0]?.focus();
                } else if (e.key === 'End') {
                  e.preventDefault();
                  e.stopPropagation();
                  items[items.length - 1]?.focus();
                }
              }}
              className="rd-tabbar__overflow-wrap"
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openOverflowGroupId === group.id}
                onClick={e => {
                  e.stopPropagation();
                  setOpenOverflowGroupId(prev =>
                    prev === group.id ? null : group.id
                  );
                }}
                onKeyDown={e => {
                  if (e.key === 'ArrowDown' && openOverflowGroupId !== group.id) {
                    e.preventDefault();
                    setOpenOverflowGroupId(group.id);
                  }
                }}
                title={
                  localeStrings?.overflowTabsTooltip ||
                  '열려 있는 전체 탭 목록 보기'
                }
                className="rd-tabbar__overflow-btn ws-themed-muted"
              >
                <span>{group.views.length}</span>
                <ChevronDown className="rd-icon-xs" />
              </button>

              {openOverflowGroupId === group.id && (
                <div
                  role="menu"
                  onClick={e => e.stopPropagation()}
                  className={`ws-themed-popover rd-tabbar__overflow-menu ${
                    groupRect.top > 220 && groupRect.height < 220
                      ? 'rd-tabbar__overflow-menu--up'
                      : ''
                  }`}
                >
                  {group.views.map(vId => {
                    const spec = views[vId];
                    const isAct = group.activeViewId === vId;
                    return (
                      <div
                        key={vId}
                        ref={el => {
                          if (isAct && el) {
                            el.scrollIntoView?.({ block: 'nearest' });
                          }
                        }}
                        role="menuitem"
                        tabIndex={0}
                        onClick={() => {
                          openViewInDocumentGroup(vId, group.id);
                          setOpenOverflowGroupId(null);
                        }}
                        onKeyDown={e => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            openViewInDocumentGroup(vId, group.id);
                            setOpenOverflowGroupId(null);
                          }
                        }}
                        className={`rd-tabbar__overflow-item ${
                          isAct ? 'rd-tabbar__overflow-item--active' : ''
                        }`}
                      >
                        <div className="rd-tabbar__overflow-item-left">
                          <ViewIcon
                            name={spec?.icon}
                            className="rd-icon-sm rd-icon-accent"
                          />
                          <span
                            className={`rd-truncate ${
                              spec?.preview ? 'rd-tab__title--preview' : ''
                            }`}
                          >
                            {spec?.title || vId}
                          </span>
                          {spec?.badge !== undefined && spec.badge !== '' && (
                            <span className="rd-tab-badge">{spec.badge}</span>
                          )}
                          {spec?.dirty && (
                            <span className="rd-tab__dirty-dot" />
                          )}
                        </div>
                        <div className="rd-tabbar__overflow-item-right">
                          {isAct && (
                            <Check className="rd-icon-sm rd-icon-teal" />
                          )}
                          {spec?.pinned ? (
                            <Pin className="rd-icon-xs rd-icon-teal" />
                          ) : (
                            spec?.closable !== false &&
                            !group.locked && (
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  closeViewById(vId);
                                }}
                                className="rd-tabbar__overflow-close"
                              >
                                <X className="rd-icon-xs" />
                              </button>
                            )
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

          {showGroupHeaderActions &&
            !group.edgeSlot &&
            !group.locked &&
            group.views.length > 0 &&
            !isMaximized &&
            quickSplitGroup && (
              <>
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    quickSplitGroup(
                      group.id,
                      e.altKey ? 'vertical' : 'horizontal',
                      group.activeViewId || undefined
                    );
                  }}
                  className="rd-tabbar__icon-btn ws-themed-muted"
                  title={
                    localeStrings?.splitRightHeaderTooltip ||
                    '우측으로 빠른 분할 (Alt+클릭: 하단 분할)'
                  }
                >
                  <Columns className="rd-icon-sm" />
                </button>
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    quickSplitGroup(
                      group.id,
                      'vertical',
                      group.activeViewId || undefined
                    );
                  }}
                  className="rd-tabbar__icon-btn ws-themed-muted"
                  title={
                    localeStrings?.splitDownHeaderTooltip ||
                    '하단으로 빠른 분할 (Split Down)'
                  }
                >
                  <Rows className="rd-icon-sm" />
                </button>
              </>
            )}

          {showGroupHeaderActions &&
            !group.locked &&
            group.views.length > 0 &&
            !isMaximized &&
            floatView &&
            group.activeViewId && (
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  if (group.activeViewId) {
                    floatView(group.activeViewId);
                  }
                }}
                className="rd-tabbar__icon-btn ws-themed-muted"
                title={
                  localeStrings?.floatViewHeaderTooltip ||
                  '활성 탭을 플로팅 창으로 분리 (Float Active Tab)'
                }
              >
                <AppWindow className="rd-icon-sm" />
              </button>
            )}

          {showGroupHeaderActions && group.views.length > 0 && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                toggleMaximizeGroup(group.id);
              }}
              className="rd-tabbar__icon-btn ws-themed-muted"
              title={
                isMaximized
                  ? localeStrings?.restoreGroupTooltip ||
                    '그룹 크기 복원 (Restore Group)'
                  : localeStrings?.maximizeGroupTooltip ||
                    '그룹 최대화 (Maximize Group)'
              }
            >
              {isMaximized ? (
                <Minimize2 className="rd-icon-sm" />
              ) : (
                <Maximize2 className="rd-icon-sm" />
              )}
            </button>
          )}

          {group.edgeSlot && !isMaximized && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                if (group.edgeSlot) {
                  controller.toggleEdgeSlotDrawer(group.edgeSlot);
                }
              }}
              className={`rd-tabbar__icon-btn ${
                isDrawer ? 'rd-tabbar__icon-btn--drawer-active' : 'ws-themed-muted'
              }`}
              title={
                isDrawer
                  ? localeStrings?.drawerActiveTooltip ||
                    '현재 Slide-Over 드로어 모드 (클릭하여 그리드 고정 도킹으로 전환)'
                  : localeStrings?.drawerInactiveTooltip ||
                    '현재 그리드 고정 도킹 모드 (클릭하여 Slide-Over 오버레이 드로어로 전환)'
              }
            >
              <Layers className="rd-icon-sm" />
            </button>
          )}

          {!group.isCenterRootGroup && !isMaximized && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                toggleGroupCollapse(group.id);
              }}
              className="rd-tabbar__icon-btn ws-themed-muted"
              title={localeStrings?.collapsePanelTooltip || '패널 접기'}
            >
              <Minus className="rd-icon-sm" />
            </button>
          )}
        </div>
      </div>
      )}
      {group.views.length === 0 && (
        <div className="rd-group__empty">
          {renderEmptyCenter ? (
            renderEmptyCenter({
              controller
            })
          ) : (
            <div className="ws-themed-popover rd-group__empty-card">
              <div className="rd-group__empty-icon">
                <Layers className="rd-icon-md" />
              </div>
              <div className="rd-group__empty-title">
                {localeStrings?.emptyCenterMessage ||
                  '모든 문서를 닫아도 중앙 컨텐츠 공간은 항상 유지됩니다'}
              </div>
              <div className="rd-group__empty-desc">
                {localeStrings?.emptyCenterSubMessage ||
                  '탭을 이 영역으로 드래그하여 도킹하거나 상단 메뉴에서 새 뷰를 열어보세요.'}
              </div>
            </div>
          )}
        </div>
      )}

      {isDrawer && group.edgeSlot && onDrawerResizePointerDown && (
        <div
          role="separator"
          aria-label={`Resize drawer ${group.id}`}
          onPointerDown={e => {
            const el = e.currentTarget;
            el.setAttribute('data-dragging', 'true');
            const clear = () => {
              el.removeAttribute('data-dragging');
              window.removeEventListener('pointerup', clear);
              window.removeEventListener('pointercancel', clear);
            };
            window.addEventListener('pointerup', clear);
            window.addEventListener('pointercancel', clear);
            onDrawerResizePointerDown(e, groupRect);
          }}
          title={
            localeStrings?.drawerResizeTooltip ||
            '드래그하여 Slide-Over 드로어 크기 조절 (120fps Direct-DOM)'
          }
          className={`rd-drawer-sash ${
            group.edgeSlot === 'left-top' || group.edgeSlot === 'left-bottom'
              ? 'rd-drawer-sash--right'
              : group.edgeSlot === 'right-top' ||
                  group.edgeSlot === 'right-bottom'
                ? 'rd-drawer-sash--left'
                : 'rd-drawer-sash--top'
          }`}
        >
          <span
            className={`rd-drawer-sash__pill ${
              group.edgeSlot === 'bottom'
                ? 'rd-drawer-sash__pill--horiz'
                : 'rd-drawer-sash__pill--vert'
            }`}
          />
        </div>
      )}
    </section>
  );
};
