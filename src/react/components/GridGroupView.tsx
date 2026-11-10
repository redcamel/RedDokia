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
} from '../../core/types';
import { TAB_HEADER_HEIGHT } from '../../core/geometrySolver';
import { syncTabListScrollIndicators } from '../../core/tabScrollErgonomics';
import { ViewIcon } from './ViewIcon';
import type { TabContextMenuState } from './TabContextMenu';

/**
 * Props for rendering a docked grid group or slide-over edge drawer frame.
 * @ko 그리드 도킹 그룹 또는 Slide-Over 외곽 드로어 프레임을 렌더링하기 위한 속성 인터페이스입니다.
 */
export interface GridGroupViewProps {
  /**
   * Solved pixel geometry and state for this group node.
   * @ko 이 그룹 노드의 계산된 픽셀 좌표 및 기하 상태입니다.
   */
  groupRect: GroupGeometry;
  /**
   * Whether this group currently occupies the maximized stage viewport.
   * @ko 현재 이 그룹이 워크벤치 스테이지 전체에 최대화되어 있는지 여부입니다.
   */
  isMaximized: boolean;
  /**
   * Whether this group currently holds workbench focus.
   * @ko 현재 이 그룹이 워크벤치 활성 포커스를 보유하고 있는지 여부입니다.
   */
  isActiveGroup?: boolean;
  /**
   * Merged registry of static and runtime view specifications.
   * @ko 정적 스키마와 런타임 메타데이터 패치가 병합된 뷰 스펙 레지스트리입니다.
   */
  views: Record<string, RedDokiaViewSpec>;
  /**
   * Group ID whose tab overflow dropdown menu is currently open, if any.
   * @ko 현재 탭 오버플로우 드롭다운 메뉴가 열려 있는 그룹 ID입니다.
   */
  openOverflowGroupId: string | null;
  /**
   * State setter controlling which group's tab overflow menu is open.
   * @ko 탭 오버플로우 메뉴가 열린 대상 그룹 ID를 갱신하는 상태 설정 함수입니다.
   */
  setOpenOverflowGroupId: React.Dispatch<React.SetStateAction<string | null>>;
  /**
   * View ID currently in inline title rename mode, if any.
   * @ko 현재 인라인 제목 변경 모드가 활성화된 뷰 ID입니다.
   */
  renamingViewId: string | null;
  /**
   * State setter controlling the active inline-renaming view ID.
   * @ko 인라인 제목 변경 대상 뷰 ID를 설정하는 상태 설정 함수입니다.
   */
  setRenamingViewId: React.Dispatch<React.SetStateAction<string | null>>;
  /**
   * Commits an inline tab rename and promotes preview tabs if applicable.
   * @ko 인라인 탭 이름 변경을 확정 반영하며 프리뷰 탭인 경우 정규 탭으로 승격합니다.
   */
  onCommitRenameView: (viewId: string, newTitle: string) => void;
  /**
   * Promotes a transient preview tab to a permanent tab.
   * @ko 임시 프리뷰 상태인 탭을 영구 정규 탭으로 승격합니다.
   */
  onPromotePreviewView: (viewId: string) => void;
  /**
   * Imperative workbench controller passed to custom render callbacks.
   * @ko 커스텀 렌더 콜백에 전달되는 명령형 워크벤치 컨트롤러 인스턴스입니다.
   */
  controller: RedDokiaController;
  /**
   * Direct-DOM element ref map for fast sash and drawer resizing.
   * @ko 고속 Sash 및 드로어 리사이징에 사용되는 그룹 루트 DOM 참조 맵입니다.
   */
  groupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /**
   * Direct-DOM element ref map for scrollable tab strip containers.
   * @ko 가로 스크롤 탭 리스트 컨테이너의 DOM 참조 맵입니다.
   */
  tabListDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /**
   * Focuses this group when clicked or interacted with.
   * @ko 클릭 또는 상호작용 시 해당 그룹으로 활성 포커스를 전환합니다.
   */
  onActivateGroup: (groupId: string) => void;
  /**
   * Activates a specific view tab within the given group.
   * @ko 지정된 그룹 내 특정 뷰 탭을 활성화합니다.
   */
  onActivateTab: (groupId: string, viewId: string) => void;
  /**
   * Quickly splits the group horizontally or vertically.
   * @ko 그룹을 수평 또는 수직 방향으로 즉시 분할합니다.
   */
  quickSplitGroup?: (
    groupId: string,
    direction: LayoutOrientation,
    explicitViewId?: string
  ) => void;
  /**
   * Whether to display built-in quick split and float buttons in the group header.
   * @ko 그룹 헤더 우측에 기본 빠른 분할 및 플로팅 액션 버튼을 표시할지 여부입니다.
   */
  showGroupHeaderActions?: boolean;
  /**
   * Resolved UI localization strings for tooltips and empty states.
   * @ko 툴팁 및 빈 상태 안내 문구에 사용되는 다국어 문자열 객체입니다.
   */
  localeStrings?: RedDokiaLocaleStrings;
  /**
   * Toggles maximized state for the specified group.
   * @ko 지정된 그룹의 최대화 및 크기 복원 상태를 토글합니다.
   */
  toggleMaximizeGroup: (groupId?: string) => void;
  /**
   * Collapses or expands a non-center docked panel group.
   * @ko 중앙 루트 외의 도킹 패널 그룹을 접거나 펼칩니다.
   */
  toggleGroupCollapse: (groupId: string) => void;
  /**
   * Toggles the pinned protection state of a tab.
   * @ko 탭의 고정(Pin) 보호 상태를 토글합니다.
   */
  togglePinView: (viewId: string) => void;
  /**
   * Requests closing a view tab (respecting `onBeforeCloseView` guards).
   * @ko 닫기 보호 훅(`onBeforeCloseView`)을 거쳐 지정된 뷰 탭 닫기를 요청합니다.
   */
  closeViewById: (viewId: string) => void;
  /**
   * Opens or focuses a view inside a docked document group.
   * @ko 도킹 문서 그룹 내에서 특정 뷰를 열거나 활성화합니다.
   */
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
  /**
   * Detaches a view tab into a standalone floating window.
   * @ko 지정된 뷰 탭을 독립 플로팅 윈도우로 분리합니다.
   */
  floatView?: (viewId: string) => void;
  /**
   * Starts a pointer drag session for tab docking or whole-group swapping.
   * @ko 개별 탭 도킹 또는 그룹 전체 이동·맞교환을 위한 포인터 드래그 세션을 시작합니다.
   */
  startDockDragSession: (
    e: React.PointerEvent<HTMLElement>,
    viewId: string,
    sourceGroupId: string,
    isGroupDrag?: boolean
  ) => void;
  /**
   * Handles pointer-down on a tab item (drag threshold, middle-click close, focus).
   * @ko 탭 항목의 포인터 다운 이벤트(드래그 시작 판정, 휠클릭 닫기, 포커스 전환)를 처리합니다.
   */
  handleTabPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    viewId: string,
    sourceGroupId: string
  ) => void;
  /**
   * Starts Direct-DOM resizing for a slide-over edge drawer sash.
   * @ko Slide-Over 외곽 드로어 Sash의 Direct-DOM 리사이징을 시작합니다.
   */
  onDrawerResizePointerDown?: (
    e: React.PointerEvent<HTMLDivElement>,
    groupRect: GroupGeometry
  ) => void;
  /**
   * Opens or closes the right-click tab context menu.
   * @ko 탭 우클릭 컨텍스트 메뉴 상태를 설정하거나 닫습니다.
   */
  setTabContextMenu: React.Dispatch<
    React.SetStateAction<TabContextMenuState | null>
  >;
  /**
   * Optional custom renderer for individual tab items.
   * @ko 개별 탭 항목을 커스터마이징하기 위한 선택적 렌더 콜백입니다.
   */
  renderTab?: (props: RedDokiaTabRenderProps) => React.ReactNode;
  /**
   * Optional custom action buttons injected into the group header toolbar.
   * @ko 그룹 헤더 우측 액션 영역에 주입할 커스텀 버튼 렌더 콜백입니다.
   */
  renderGroupHeaderActions?: (context: {
    group: GroupNode;
    activeViewId: string | null;
    activeViewSpec?: RedDokiaViewSpec;
    controller: RedDokiaController;
  }) => React.ReactNode;
  /**
   * Optional custom empty-state renderer when all center documents are closed.
   * @ko 중앙 문서 그룹의 모든 탭이 닫혔을 때 표시할 커스텀 빈 화면 렌더 콜백입니다.
   */
  renderEmptyCenter?: (context: {
    controller: RedDokiaController;
  }) => React.ReactNode;
}

// Isolates hook state inside custom renderTab callbacks
const TabRenderHost: React.FC<{
  renderTab: (props: RedDokiaTabRenderProps) => React.ReactNode;
  tabProps: RedDokiaTabRenderProps;
}> = ({ renderTab, tabProps }) => <>{renderTab(tabProps)}</>;

/**
 * Renders the chrome, tab strip, overflow menu, and empty state of a docked grid group or slide-over edge drawer.
 * @ko 도킹된 그리드 그룹 또는 Slide-Over 외곽 드로어의 프레임, 탭 스트립, 오버플로우 메뉴, 빈 상태를 렌더링하는 컴포넌트입니다.
 *
 * @remarks
 * Renders only group chrome and tab headers while actual view bodies live inside the workbench's persistent Zero-Unmount viewport layer.
 * @ko @remarks
 * 그룹 외곽 크롬과 탭 헤더만 담당하며, 실제 뷰 본문은 워크벤치의 영구 Zero-Unmount 뷰포트 레이어에서 포털로 렌더링됩니다.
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
  showGroupHeaderActions = false,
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
      className={`rd-group ${isDrawer ? 'rd-group--drawer' : ''} ${
        isActiveGroup ? 'rd-group--active' : ''
      }`}
    >
      {isDrawer && (
        <div
          style={{ zIndex: 28 }}
          className="rd-drawer__chrome"
          aria-hidden="true"
        />
      )}
      {/* Group tab bar, drag grip, scrollable tab strip, and header actions */}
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
        className="rd-tabbar"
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
              className="rd-tabbar__grip"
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
                <span className="rd-tab__content">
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
                </span>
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
                className="rd-tabbar__overflow-btn"
              >
                <span>{group.views.length}</span>
                <ChevronDown className="rd-icon-xs" />
              </button>

              {openOverflowGroupId === group.id && (
                <div
                  role="menu"
                  onClick={e => e.stopPropagation()}
                  className={`rd-tabbar__overflow-menu ${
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
                  className="rd-tabbar__icon-btn"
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
                  className="rd-tabbar__icon-btn"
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
                className="rd-tabbar__icon-btn"
                title={
                  localeStrings?.floatViewHeaderTooltip ||
                  '활성 탭을 플로팅 창으로 분리 (Float Active Tab)'
                }
              >
                <AppWindow className="rd-icon-sm" />
              </button>
            )}

          {(showGroupHeaderActions || isMaximized) && group.views.length > 0 && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                toggleMaximizeGroup(group.id);
              }}
              className="rd-tabbar__icon-btn"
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

          {showGroupHeaderActions && group.edgeSlot && !isMaximized && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                if (group.edgeSlot) {
                  controller.toggleEdgeSlotDrawer(group.edgeSlot);
                }
              }}
              className={`rd-tabbar__icon-btn ${
                isDrawer ? 'rd-tabbar__icon-btn--drawer-active' : ''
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
              className="rd-tabbar__icon-btn"
              title={localeStrings?.collapsePanelTooltip || '패널 접기'}
            >
              <Minus className="rd-icon-sm" />
            </button>
          )}
        </div>
      </div>
      )}
      {/* Empty center document placeholder */}
      {group.views.length === 0 && (
        <div className="rd-group__empty">
          {renderEmptyCenter ? (
            renderEmptyCenter({
              controller
            })
          ) : (
            <div className="rd-group__empty-card">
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

      {/* Direct-DOM slide-over drawer resize sash */}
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
