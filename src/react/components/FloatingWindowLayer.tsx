import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Pin,
  X
} from 'lucide-react';
import type {
  FloatingResizeDirection,
  RedDokiaController,
  RedDokiaFloatingGroup,
  RedDokiaLocaleStrings,
  RedDokiaTabRenderProps,
  RedDokiaViewSpec
} from '../../core/types';
import { TAB_HEADER_HEIGHT } from '../../core/geometrySolver';
import { syncTabListScrollIndicators } from '../../core/tabScrollErgonomics';
import { ViewIcon } from './ViewIcon';
import type { TabContextMenuState } from './TabContextMenu';

/**
 * Props for rendering the Z-ordered floating window layer above the docked grid stage.
 * @ko 그리드 스테이지 상단에 Z-Order 순으로 배치되는 플로팅 윈도우 레이어 속성 인터페이스입니다.
 */
export interface FloatingWindowLayerProps {
  /**
   * Active floating window groups rendered above the docked grid.
   * @ko 도킹 그리드 위에 렌더링되는 활성 플로팅 윈도우 그룹 목록입니다.
   */
  floatingGroups?: RedDokiaFloatingGroup[];
  /**
   * ID of the currently focused group (grid or floating).
   * @ko 현재 활성 포커스를 보유한 그룹(그리드 또는 플로팅)의 ID입니다.
   */
  activeGroupId?: string;
  /**
   * Group ID whose tab overflow dropdown menu is currently open, if any.
   * @ko 현재 탭 오버플로우 드롭다운 메뉴가 열려 있는 그룹 ID입니다.
   */
  openOverflowGroupId?: string | null;
  /**
   * State setter controlling which group's tab overflow menu is open.
   * @ko 탭 오버플로우 메뉴가 열린 대상 그룹 ID를 갱신하는 상태 설정 함수입니다.
   */
  setOpenOverflowGroupId?: React.Dispatch<React.SetStateAction<string | null>>;
  /**
   * Merged registry of static and runtime view specifications.
   * @ko 정적 스키마와 런타임 메타데이터 패치가 병합된 뷰 스펙 레지스트리입니다.
   */
  views: Record<string, RedDokiaViewSpec>;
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
   * Imperative workbench controller passed to custom tab renderers.
   * @ko 커스텀 탭 렌더 콜백에 전달되는 명령형 워크벤치 컨트롤러 인스턴스입니다.
   */
  controller: RedDokiaController;
  /**
   * Optional custom renderer for individual tab items.
   * @ko 개별 탭 항목을 커스터마이징하기 위한 선택적 렌더 콜백입니다.
   */
  renderTab?: (props: RedDokiaTabRenderProps) => React.ReactNode;
  /**
   * Direct-DOM element ref map for fast floating window dragging and resizing.
   * @ko 고속 플로팅 창 이동 및 리사이징에 사용되는 플로팅 프레임 DOM 참조 맵입니다.
   */
  floatingGroupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /**
   * Direct-DOM element ref map for scrollable tab strip containers.
   * @ko 가로 스크롤 탭 리스트 컨테이너의 DOM 참조 맵입니다.
   */
  tabListDomRefs?: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /**
   * Resolved UI localization strings for tooltips and window action buttons.
   * @ko 툴팁 및 창 제어 버튼 레이블에 사용되는 다국어 문자열 객체입니다.
   */
  localeStrings?: RedDokiaLocaleStrings;
  /**
   * Brings the specified floating window to the top of the Z-order stack.
   * @ko 지정된 플로팅 윈도우를 Z-Order 최상단으로 올리고 포커스를 부여합니다.
   */
  promoteFloatingWindowFocus: (floatingId: string) => void;
  /**
   * Starts a Direct-DOM pointer drag session to move a floating window.
   * @ko 플로팅 윈도우 위치 이동을 위한 Direct-DOM 포인터 드래그 세션을 시작합니다.
   */
  handleFloatingWindowMoveDown: (
    e: React.PointerEvent<HTMLDivElement>,
    fg: RedDokiaFloatingGroup
  ) => void;
  /**
   * Starts an 8-directional Direct-DOM resize session on a floating window edge or corner.
   * @ko 플로팅 윈도우 가장자리 또는 모서리에서 8방향 Direct-DOM 리사이징 세션을 시작합니다.
   */
  handleFloatingWindowResizeDown: (
    e: React.PointerEvent<HTMLDivElement>,
    fg: RedDokiaFloatingGroup,
    direction: FloatingResizeDirection
  ) => void;
  /**
   * Handles pointer-down on a floating tab item (tear-off/dock drag, middle-click close, focus).
   * @ko 플로팅 탭 항목의 포인터 다운 이벤트(재도킹 드래그, 휠클릭 닫기, 포커스 전환)를 처리합니다.
   */
  handleTabPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    viewId: string,
    sourceGroupId: string
  ) => void;
  /**
   * Activates a specific view tab within a multi-tab floating window.
   * @ko 다중 탭 플로팅 윈도우 내 특정 뷰 탭을 활성화합니다.
   */
  onActivateFloatingTab: (floatingId: string, viewId: string) => void;
  /**
   * Opens or closes the right-click tab context menu.
   * @ko 탭 우클릭 컨텍스트 메뉴 상태를 설정하거나 닫습니다.
   */
  setTabContextMenu: React.Dispatch<
    React.SetStateAction<TabContextMenuState | null>
  >;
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
   * Re-docks a single view into a grid document group.
   * @ko 단일 뷰를 그리드 문서 그룹으로 재도킹하여 엽니다.
   */
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
  /**
   * Re-docks all tabs of a floating window back into the main grid.
   * @ko 플로팅 윈도우의 모든 탭을 메인 그리드 그룹으로 일괄 재도킹합니다.
   */
  redockFloatingGroup?: (floatingId: string, preferredGroupId?: string) => void;
  /**
   * Detaches a single view into a standalone OS browser pop-out window.
   * @ko 단일 뷰를 별도 OS 브라우저 팝아웃 창으로 분리합니다.
   */
  popoutView?: (viewId: string) => void;
  /**
   * Detaches an entire multi-tab floating group into a standalone OS browser pop-out window.
   * @ko 다중 탭 플로팅 그룹 전체를 별도 OS 브라우저 팝아웃 창으로 분리합니다.
   */
  popoutGroup?: (groupId: string) => void;
  /**
   * Collapses (rolls up) or expands a floating window to its header bar.
   * @ko 플로팅 윈도우를 타이틀바만 남기고 접거나(Roll-up) 원래 높이로 펼칩니다.
   */
  toggleFloatingCollapse?: (floatingId: string) => void;
  /**
   * Maximizes or restores a floating window within the workbench stage.
   * @ko 워크벤치 스테이지 영역 내에서 플로팅 윈도우를 최대화하거나 원래 크기로 복원합니다.
   */
  toggleFloatingMaximize?: (floatingId: string) => void;
}

// Isolates hook state inside custom renderTab callbacks for floating tabs
const FloatingTabRenderHost: React.FC<{
  renderTab: (props: RedDokiaTabRenderProps) => React.ReactNode;
  tabProps: RedDokiaTabRenderProps;
}> = ({ renderTab, tabProps }) => <>{renderTab(tabProps)}</>;

/**
 * Renders Z-ordered floating window frames with multi-tab headers, window controls, and 8-way resize handles.
 * @ko 다중 탭 헤더, 창 제어 버튼(접기·최대화·팝아웃·재도킹), 8방향 리사이즈 핸들을 갖춘 Z-Order 플로팅 윈도우 프레임 레이어를 렌더링합니다.
 *
 * @remarks
 * Renders floating window chrome and tab bars while active view contents remain mounted in the persistent Zero-Unmount viewport layer.
 * @ko @remarks
 * 플로팅 창의 외곽 크롬과 탭 바만 렌더링하며, 실제 활성 뷰 컨텐츠는 영구 Zero-Unmount 뷰포트 레이어에 마운트된 상태로 좌표만 동기화됩니다.
 */
export const FloatingWindowLayer: React.FC<FloatingWindowLayerProps> = ({
  floatingGroups,
  activeGroupId,
  openOverflowGroupId,
  setOpenOverflowGroupId,
  views,
  renamingViewId,
  setRenamingViewId,
  onCommitRenameView,
  onPromotePreviewView,
  controller,
  renderTab,
  floatingGroupDomRefs,
  tabListDomRefs,
  localeStrings,
  promoteFloatingWindowFocus,
  handleFloatingWindowMoveDown,
  handleFloatingWindowResizeDown,
  handleTabPointerDown,
  onActivateFloatingTab,
  setTabContextMenu,
  togglePinView,
  closeViewById,
  openViewInDocumentGroup,
  redockFloatingGroup,
  popoutView,
  popoutGroup,
  toggleFloatingCollapse,
  toggleFloatingMaximize
}) => {
  const [renameDraft, setRenameDraft] = useState('');

  useEffect(() => {
    if (renamingViewId) {
      setRenameDraft(views[renamingViewId]?.title || renamingViewId);
    }
  }, [renamingViewId, views]);

  if (!floatingGroups || floatingGroups.length === 0) return null;

  return (
    <>
      {floatingGroups.map(fg => {
        const frameZ = 30 + (fg.zOrder || 1) * 3;
        const headerAndResizerZ = frameZ + 2;
        const isMaximized = Boolean(fg.maximized);
        const isCollapsed = Boolean(fg.collapsed) && !isMaximized;
        const isActiveGroup = activeGroupId === fg.id;
        const isOverflowOpen = openOverflowGroupId === fg.id;
        return (
          <section
            key={fg.id}
            ref={el => {
              floatingGroupDomRefs.current[fg.id] = el;
            }}
            onPointerDown={() => promoteFloatingWindowFocus(fg.id)}
            style={{
              position: 'absolute',
              top: isMaximized ? 0 : fg.top,
              left: isMaximized ? 0 : fg.left,
              width: isMaximized ? '100%' : fg.width,
              height: isMaximized
                ? '100%'
                : isCollapsed
                  ? TAB_HEADER_HEIGHT
                  : fg.height
            }}
            className={`rd-group rd-group--floating ${
              isActiveGroup ? 'rd-group--active' : ''
            } ${isCollapsed ? 'rd-group--collapsed' : ''} ${
              isMaximized ? 'rd-group--maximized' : ''
            }`}
          >
            <div
              style={{ zIndex: frameZ }}
              className="rd-floating__chrome"
              aria-hidden="true"
            />
            {/* Draggable floating title bar and scrollable tab strip */}
            <div
              style={{
                height: TAB_HEADER_HEIGHT,
                zIndex: isOverflowOpen ? 310 : headerAndResizerZ
              }}
              onPointerDown={e => handleFloatingWindowMoveDown(e, fg)}
              onDoubleClick={() => toggleFloatingMaximize?.(fg.id)}
              onWheel={e => {
                const listEl = e.currentTarget.querySelector(
                  '[role="tablist"]'
                ) as HTMLElement | null;
                if (listEl && e.deltaY !== 0) {
                  listEl.scrollLeft += e.deltaY;
                  syncTabListScrollIndicators(listEl);
                }
              }}
              className="rd-tabbar rd-tabbar--draggable"
            >
              <div className="rd-tabbar__left">
                <span className="rd-mode-pill">FLOAT</span>
                <div
                  ref={el => {
                    if (tabListDomRefs) {
                      tabListDomRefs.current[fg.id] = el;
                    }
                    syncTabListScrollIndicators(el);
                  }}
                  onScroll={e => syncTabListScrollIndicators(e.currentTarget)}
                  role="tablist"
                  aria-label={fg.id}
                  className="rd-tablist-scroll"
                >
                  {fg.views.map((vId, idx) => {
                  const v = views[vId];
                  const active = fg.activeViewId === vId;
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
                          className={`rd-tab__title rd-tab__title--float ${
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
                        v?.closable !== false ? (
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
                        v?.closable !== false && (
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
                    groupId: fg.id,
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
                      role="tab"
                      tabIndex={active ? 0 : -1}
                      aria-selected={active}
                      data-reddokia-tab="true"
                      data-reddokia-tab-id={vId}
                      data-reddokia-preview={isPreview ? 'true' : undefined}
                      onPointerDown={e => handleTabPointerDown(e, vId, fg.id)}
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
                        const count = fg.views.length;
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
                          const nextViewId = fg.views[nextIdx];
                          if (nextViewId) {
                            onActivateFloatingTab(fg.id, nextViewId);
                            const frameEl = floatingGroupDomRefs.current[fg.id];
                            const nextEl = frameEl?.querySelector(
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
                          groupId: fg.id
                        });
                      }}
                      onClick={e => {
                        e.stopPropagation();
                        onActivateFloatingTab(fg.id, vId);
                      }}
                      title={
                        isPreview
                          ? localeStrings?.previewTabTooltip ||
                            '프리뷰 탭 (더블클릭하여 정규 탭으로 유지 · 우클릭 메뉴)'
                          : localeStrings?.tabDragTooltip ||
                            '드래그하여 그리드/플로팅 이동 · 휠클릭 닫기 · 우클릭 메뉴'
                      }
                      className={`rd-tab rd-tab--compact ${
                        active ? 'rd-tab--active' : ''
                      }`}
                    >
                      {renderTab ? (
                        <FloatingTabRenderHost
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

              {/* Floating window controls (overflow, roll-up, maximize, pop-out, re-dock) */}
              <div
                onPointerDown={e => e.stopPropagation()}
                onDoubleClick={e => e.stopPropagation()}
                className="rd-tabbar__actions"
              >
                {fg.views.length > 1 && setOpenOverflowGroupId && (
                  <div
                    onKeyDown={e => {
                      if (openOverflowGroupId !== fg.id) return;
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
                        const next =
                          curIdx >= 0 ? (curIdx + 1) % items.length : 0;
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
                      aria-expanded={openOverflowGroupId === fg.id}
                      onClick={e => {
                        e.stopPropagation();
                        setOpenOverflowGroupId(prev =>
                          prev === fg.id ? null : fg.id
                        );
                      }}
                      onKeyDown={e => {
                        if (
                          e.key === 'ArrowDown' &&
                          openOverflowGroupId !== fg.id
                        ) {
                          e.preventDefault();
                          setOpenOverflowGroupId(fg.id);
                        }
                      }}
                      title={
                        localeStrings?.overflowTabsTooltip ||
                        '열려 있는 전체 탭 목록 보기'
                      }
                      className="rd-tabbar__overflow-btn"
                    >
                      <span>{fg.views.length}</span>
                      <ChevronDown className="rd-icon-xs" />
                    </button>

                    {openOverflowGroupId === fg.id && (
                      <div
                        role="menu"
                        onClick={e => e.stopPropagation()}
                        className={`rd-tabbar__overflow-menu ${
                          fg.top > 260 && fg.collapsed
                            ? 'rd-tabbar__overflow-menu--up'
                            : ''
                        }`}
                      >
                        {fg.views.map(vId => {
                          const spec = views[vId];
                          const isAct = fg.activeViewId === vId;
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
                                onActivateFloatingTab(fg.id, vId);
                                setOpenOverflowGroupId(null);
                              }}
                              onKeyDown={e => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  onActivateFloatingTab(fg.id, vId);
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
                                  spec?.closable !== false && (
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
                {toggleFloatingCollapse && !isMaximized && (
                  <button
                    type="button"
                    onClick={() => toggleFloatingCollapse(fg.id)}
                    title={
                      isCollapsed
                        ? localeStrings?.expandFloatingTooltip ||
                          '플로팅 창 펼치기 (Expand Floating Window)'
                        : localeStrings?.rollupFloatingTooltip ||
                          '플로팅 창 타이틀바만 남기고 접기 (Roll-up Floating Window)'
                    }
                    className="rd-tabbar__icon-btn"
                  >
                    {isCollapsed ? (
                      <ChevronDown className="rd-icon-sm" />
                    ) : (
                      <ChevronUp className="rd-icon-sm" />
                    )}
                  </button>
                )}
                {toggleFloatingMaximize && (
                  <button
                    type="button"
                    onClick={() => toggleFloatingMaximize(fg.id)}
                    title={
                      isMaximized
                        ? localeStrings?.restoreFloatingTooltip ||
                          '플로팅 창 크기 복원 (Restore Floating Window)'
                        : localeStrings?.maximizeFloatingTooltip ||
                          '플로팅 창 최대화 (Maximize Floating Window)'
                    }
                    className="rd-tabbar__icon-btn"
                  >
                    {isMaximized ? (
                      <Minimize2 className="rd-icon-sm" />
                    ) : (
                      <Maximize2 className="rd-icon-sm" />
                    )}
                  </button>
                )}
                {(popoutView || popoutGroup) && fg.activeViewId && (
                  <button
                    type="button"
                    onClick={() => {
                      if (fg.views.length > 1 && popoutGroup) {
                        popoutGroup(fg.id);
                      } else if (fg.activeViewId && popoutView) {
                        popoutView(fg.activeViewId);
                      }
                    }}
                    title={
                      localeStrings?.popoutWindow ||
                      '별도 OS 브라우저 창으로 분리 (Multi-Monitor Pop-out)'
                    }
                    className="rd-tabbar__pill-btn rd-tabbar__pill-btn--teal"
                  >
                    {localeStrings?.popoutButton || 'Pop-out'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (redockFloatingGroup) {
                      redockFloatingGroup(fg.id);
                    } else if (fg.activeViewId) {
                      openViewInDocumentGroup(fg.activeViewId);
                    }
                  }}
                  title={
                    localeStrings?.redockToGrid ||
                    '플로팅 창의 탭들을 그리드로 다시 도킹 (Re-dock to Grid)'
                  }
                  className="rd-tabbar__pill-btn rd-tabbar__pill-btn--accent"
                >
                  {localeStrings?.dockButton || 'Dock'}
                </button>
                {fg.activeViewId &&
                  views[fg.activeViewId]?.closable !== false &&
                  !views[fg.activeViewId]?.pinned && (
                    <button
                      type="button"
                      onClick={() => {
                        if (fg.activeViewId) closeViewById(fg.activeViewId);
                      }}
                      title={
                        localeStrings?.closeTabTooltip || '활성 플로팅 탭 닫기'
                      }
                      className="rd-tabbar__icon-btn rd-tabbar__icon-btn--danger"
                    >
                      <X className="rd-icon-sm" />
                    </button>
                  )}
              </div>
            </div>

            {!isCollapsed && <div className="rd-floating__spacer" />}

            {/* 8-way Direct-DOM resize handles */}
            {!isMaximized && !isCollapsed && (
              <>
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'n')}
                  className="rd-floating__resizer rd-floating__resizer--n"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 's')}
                  className="rd-floating__resizer rd-floating__resizer--s"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'w')}
                  className="rd-floating__resizer rd-floating__resizer--w"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'e')}
                  className="rd-floating__resizer rd-floating__resizer--e"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'nw')}
                  className="rd-floating__resizer rd-floating__resizer--nw"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'ne')}
                  className="rd-floating__resizer rd-floating__resizer--ne"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'sw')}
                  className="rd-floating__resizer rd-floating__resizer--sw"
                />
                <div
                  style={{ zIndex: headerAndResizerZ }}
                  onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'se')}
                  title={
                    localeStrings?.floatingResizeTooltip ||
                    '드래그하여 플로팅 창 크기 조절 (8방향 지원)'
                  }
                  className="rd-floating__resizer rd-floating__resizer--se"
                >
                  <div className="rd-floating__se-corner" />
                </div>
              </>
            )}
          </section>
        );
      })}
    </>
  );
};
