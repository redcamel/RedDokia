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
} from '../types';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';
import { syncTabListScrollIndicators } from '../core/tabScrollErgonomics';
import { ViewIcon } from './ViewIcon';
import type { TabContextMenuState } from './TabContextMenu';

export interface FloatingWindowLayerProps {
  floatingGroups?: RedDokiaFloatingGroup[];
  activeGroupId?: string;
  openOverflowGroupId?: string | null;
  setOpenOverflowGroupId?: React.Dispatch<React.SetStateAction<string | null>>;
  views: Record<string, RedDokiaViewSpec>;
  renamingViewId: string | null;
  setRenamingViewId: React.Dispatch<React.SetStateAction<string | null>>;
  onCommitRenameView: (viewId: string, newTitle: string) => void;
  onPromotePreviewView: (viewId: string) => void;
  controller: RedDokiaController;
  renderTab?: (props: RedDokiaTabRenderProps) => React.ReactNode;
  floatingGroupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  tabListDomRefs?: React.MutableRefObject<Record<string, HTMLElement | null>>;
  localeStrings?: RedDokiaLocaleStrings;
  promoteFloatingWindowFocus: (floatingId: string) => void;
  handleFloatingWindowMoveDown: (
    e: React.PointerEvent<HTMLDivElement>,
    fg: RedDokiaFloatingGroup
  ) => void;
  handleFloatingWindowResizeDown: (
    e: React.PointerEvent<HTMLDivElement>,
    fg: RedDokiaFloatingGroup,
    direction: FloatingResizeDirection
  ) => void;
  handleTabPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    viewId: string,
    sourceGroupId: string
  ) => void;
  onActivateFloatingTab: (floatingId: string, viewId: string) => void;
  setTabContextMenu: React.Dispatch<
    React.SetStateAction<TabContextMenuState | null>
  >;
  togglePinView: (viewId: string) => void;
  closeViewById: (viewId: string) => void;
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
  redockFloatingGroup?: (floatingId: string, preferredGroupId?: string) => void;
  popoutView?: (viewId: string) => void;
  popoutGroup?: (groupId: string) => void;
  toggleFloatingCollapse?: (floatingId: string) => void;
  toggleFloatingMaximize?: (floatingId: string) => void;
}

const FloatingTabRenderHost: React.FC<{
  renderTab: (props: RedDokiaTabRenderProps) => React.ReactNode;
  tabProps: RedDokiaTabRenderProps;
}> = ({ renderTab, tabProps }) => <>{renderTab(tabProps)}</>;

/**
 * SPEC 10, SPEC 14, SPEC 16, SPEC 17, SPEC 20, SPEC 21, SPEC 33, SPEC 47, SPEC 61: Zero-Unmount 플로팅 패널 크롬, Roll-up/Maximize 및 8방향 리사이즈 레이어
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
            className={`ws-themed-group rd-group rd-group--floating ${
              isActiveGroup ? 'rd-group--active' : ''
            } ${isCollapsed ? 'rd-group--collapsed' : ''} ${
              isMaximized ? 'rd-group--maximized' : ''
            }`}
          >
            <div
              style={{ zIndex: frameZ }}
              className="ws-themed-group rd-floating__chrome"
              aria-hidden="true"
            />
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
              className="ws-themed-tabbar rd-tabbar rd-tabbar--draggable"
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
                    </>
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
                      className="rd-tabbar__overflow-btn ws-themed-muted"
                    >
                      <span>{fg.views.length}</span>
                      <ChevronDown className="rd-icon-xs" />
                    </button>

                    {openOverflowGroupId === fg.id && (
                      <div
                        role="menu"
                        onClick={e => e.stopPropagation()}
                        className={`ws-themed-popover rd-tabbar__overflow-menu ${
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
                    className="rd-tabbar__icon-btn ws-themed-muted"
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
                    className="rd-tabbar__icon-btn ws-themed-muted"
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
                      className="rd-tabbar__icon-btn rd-tabbar__icon-btn--danger ws-themed-muted"
                    >
                      <X className="rd-icon-sm" />
                    </button>
                  )}
              </div>
            </div>

            {!isCollapsed && <div className="rd-floating__spacer" />}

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
