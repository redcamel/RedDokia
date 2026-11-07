import React from 'react';
import { Pin, X } from 'lucide-react';
import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../types';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';
import { ViewIcon } from './ViewIcon';
import type { TabContextMenuState } from './TabContextMenu';

export interface FloatingWindowLayerProps {
  floatingGroups?: RedDokiaFloatingGroup[];
  views: Record<string, RedDokiaViewSpec>;
  activeTheme: RedDokiaTheme;
  floatingGroupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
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
  popoutView?: (viewId: string) => void;
}

/**
 * SPEC 10, SPEC 14, SPEC 16, SPEC 17, SPEC 20, SPEC 21: Zero-Unmount 플로팅 패널 크롬 및 8방향 리사이즈 레이어
 */
export const FloatingWindowLayer: React.FC<FloatingWindowLayerProps> = ({
  floatingGroups,
  views,
  floatingGroupDomRefs,
  promoteFloatingWindowFocus,
  handleFloatingWindowMoveDown,
  handleFloatingWindowResizeDown,
  handleTabPointerDown,
  onActivateFloatingTab,
  setTabContextMenu,
  togglePinView,
  closeViewById,
  openViewInDocumentGroup,
  popoutView
}) => {
  if (!floatingGroups || floatingGroups.length === 0) return null;

  return (
    <>
      {floatingGroups.map(fg => {
        const frameZ = 30 + (fg.zOrder || 1) * 2;
        return (
          <section
            key={fg.id}
            ref={el => {
              floatingGroupDomRefs.current[fg.id] = el;
            }}
            onPointerDown={() => promoteFloatingWindowFocus(fg.id)}
            style={{
              position: 'absolute',
              top: fg.top,
              left: fg.left,
              width: fg.width,
              height: fg.height,
              zIndex: frameZ
            }}
            className="ws-themed-group flex flex-col border-2 border-[var(--rd-accent-teal)]/60 shadow-2xl overflow-hidden"
          >
            <div
              style={{ height: TAB_HEADER_HEIGHT }}
              onPointerDown={e => handleFloatingWindowMoveDown(e, fg)}
              onWheel={e => {
                if (e.deltaY !== 0) {
                  e.currentTarget.scrollLeft += e.deltaY;
                }
              }}
              className="ws-themed-tabbar border-b flex items-center justify-between px-2 cursor-move shrink-0"
            >
              <div
                role="tablist"
                aria-label={fg.id}
                className="flex items-center gap-1 min-w-0 overflow-x-auto no-scrollbar"
              >
                <span className="px-1.5 py-0.5 rounded bg-[var(--rd-accent-teal)]/20 text-[var(--rd-accent-teal)] font-mono text-[9px] font-bold shrink-0">
                  FLOAT
                </span>
                {fg.views.map((vId, idx) => {
                  const v = views[vId];
                  const active = fg.activeViewId === vId;
                  return (
                    <div
                      key={vId}
                      role="tab"
                      tabIndex={active ? 0 : -1}
                      aria-selected={active}
                      data-reddokia-tab="true"
                      data-reddokia-tab-id={vId}
                      onPointerDown={e => handleTabPointerDown(e, vId, fg.id)}
                      onKeyDown={e => {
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
                      title="드래그하여 그리드/플로팅 이동 · 휠클릭 닫기 · 우클릭 메뉴"
                      className={`group/tab h-8 px-2.5 rounded-t-md flex items-center gap-1.5 text-xs border-t-2 cursor-grab active:cursor-grabbing shrink-0 transition-colors ${
                        active ? 'font-medium' : 'hover:opacity-95'
                      }`}
                    >
                      <ViewIcon
                        name={v?.icon}
                        className="w-3.5 h-3.5 shrink-0"
                      />
                      <span className="truncate max-w-[150px]">
                        {v?.title || vId}
                      </span>
                      {v?.badge && (
                        <span className="rd-tab-badge px-1 py-0.2 rounded text-[9px] font-mono font-semibold leading-tight shrink-0">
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
                          className="ml-1 text-[var(--rd-accent-teal)] hover:opacity-80 flex items-center justify-center"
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
                            className="ml-1 w-3.5 h-3.5 flex items-center justify-center"
                          >
                            <span className="w-2 h-2 rounded-full bg-[var(--rd-accent-teal)] group-hover/tab:hidden" />
                            <X className="w-3 h-3 hidden group-hover/tab:block opacity-80 hover:opacity-100" />
                          </button>
                        ) : (
                          <span
                            title="저장되지 않은 변경사항"
                            className="ml-1 w-2 h-2 rounded-full bg-[var(--rd-accent-teal)]"
                          />
                        )
                      ) : (
                        v?.closable !== false && (
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              closeViewById(vId);
                            }}
                            className="opacity-60 hover:opacity-100 ml-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 shrink-0 pl-1">
                {popoutView && fg.activeViewId && (
                  <button
                    type="button"
                    onClick={() => {
                      if (fg.activeViewId) popoutView(fg.activeViewId);
                    }}
                    title="별도 OS 브라우저 창으로 분리 (Multi-Monitor Pop-out)"
                    className="px-2 py-0.5 rounded bg-[var(--rd-accent-teal)]/20 hover:bg-[var(--rd-accent-teal)] text-[var(--rd-accent-teal)] hover:text-black font-mono text-[10px]"
                  >
                    Pop-out
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (fg.activeViewId) {
                      openViewInDocumentGroup(fg.activeViewId);
                    }
                  }}
                  title="활성 탭을 그리드로 다시 도킹 (Re-dock to Grid)"
                  className="px-2 py-0.5 rounded bg-[var(--rd-accent)]/20 hover:bg-[var(--rd-accent)] text-[var(--rd-accent)] hover:text-white font-mono text-[10px]"
                >
                  Dock
                </button>
                {fg.activeViewId &&
                  views[fg.activeViewId]?.closable !== false &&
                  !views[fg.activeViewId]?.pinned && (
                    <button
                      type="button"
                      onClick={() => {
                        if (fg.activeViewId) closeViewById(fg.activeViewId);
                      }}
                      title="활성 플로팅 탭 닫기"
                      className="p-1 rounded hover:bg-rose-500/20 ws-themed-muted hover:text-rose-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
              </div>
            </div>

            <div className="flex-1 pointer-events-none" />

            {/* SPEC 14: 플로팅 창 8방향(n, s, e, w, nw, ne, sw, se) Direct-DOM 리사이즈 핸들 */}
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'n')}
              className="absolute top-0 left-3 right-3 h-1.5 cursor-ns-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 's')}
              className="absolute bottom-0 left-3 right-3 h-1.5 cursor-ns-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'w')}
              className="absolute left-0 top-3 bottom-3 w-1.5 cursor-ew-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'e')}
              className="absolute right-0 top-3 bottom-3 w-1.5 cursor-ew-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'nw')}
              className="absolute top-0 left-0 w-3.5 h-3.5 cursor-nwse-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'ne')}
              className="absolute top-0 right-0 w-3.5 h-3.5 cursor-nesw-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'sw')}
              className="absolute bottom-0 left-0 w-3.5 h-3.5 cursor-nesw-resize z-50"
            />
            <div
              onPointerDown={e => handleFloatingWindowResizeDown(e, fg, 'se')}
              title="드래그하여 플로팅 창 크기 조절 (8방향 지원)"
              className="absolute right-0 bottom-0 w-4 h-4 cursor-nwse-resize z-50 flex items-end justify-end p-0.5 text-[var(--rd-accent-teal)]"
            >
              <div className="w-2 h-2 border-r-2 border-b-2 border-[var(--rd-accent-teal)]" />
            </div>
          </section>
        );
      })}
    </>
  );
};
