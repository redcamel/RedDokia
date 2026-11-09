import React from 'react';
import { ChevronRight, ExternalLink, Terminal, Zap } from 'lucide-react';
import type {
  EdgeGroupsScanResult,
  EdgeSlot,
  RedDokiaController,
  RedDokiaLocaleStrings,
  RedDokiaPopoutWindow,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../types';
import { ViewIcon } from './ViewIcon';

export interface WorkbenchStatusBarProps {
  showEdgeBars: boolean;
  bottomBarEnabled: boolean;
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;
  edgeGroups: EdgeGroupsScanResult;
  edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement | null>>;
  views?: Record<string, RedDokiaViewSpec>;
  localeStrings?: RedDokiaLocaleStrings;
  popoutWindows?: RedDokiaPopoutWindow[];
  isDraggingTab?: boolean;
  activeGroupId: string;
  activeViewTitle: string;
  visibleGroupCount: number;
  activeTheme: RedDokiaTheme;
  containerSize: { width: number; height: number };
  controller: RedDokiaController;
  toggleEdgeSlot: (slot: EdgeSlot) => void;
  onActivateOrToggleEdgeView?: (groupId: string, viewId: string) => void;
  onDockBackPopoutView?: (viewId: string) => void;
  startDockDragSession?: (
    e: React.PointerEvent<HTMLElement>,
    viewId: string,
    sourceGroupId: string,
    isGroupDrag?: boolean
  ) => void;
  renderStatusBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
}

export function WorkbenchStatusBar({
  showEdgeBars,
  bottomBarEnabled,
  edgeDrawerSlots,
  edgeGroups,
  edgeBucketDomRefs,
  views,
  localeStrings,
  popoutWindows,
  isDraggingTab = false,
  activeGroupId,
  activeViewTitle,
  visibleGroupCount,
  activeTheme,
  containerSize,
  controller,
  toggleEdgeSlot,
  onActivateOrToggleEdgeView,
  onDockBackPopoutView,
  startDockDragSession,
  renderStatusBarRight
}: WorkbenchStatusBarProps) {
  const bottomGroup = edgeGroups.bottom;
  const isBottomOpen = Boolean(bottomGroup && !bottomGroup.collapsed);
  const isBottomDrawer = Boolean(edgeDrawerSlots?.bottom);
  const bottomLabel = localeStrings?.statusBarBottom || 'Bottom';
  const activeLabel = localeStrings?.statusBarActive || 'Active';
  const panelsLabel = localeStrings?.statusBarPanels || 'Panels';

  return (
    <footer className="ws-themed-header rd-statusbar">
      <div className="rd-statusbar__left">
        {showEdgeBars && bottomBarEnabled && (
          <>
            <button
              ref={el => {
                edgeBucketDomRefs.current.bottom = el;
              }}
              type="button"
              aria-expanded={isBottomOpen}
              aria-label={`${bottomLabel}${isBottomDrawer ? ' (Drawer)' : ''}`}
              onClick={() => toggleEdgeSlot('bottom')}
              title={`${bottomLabel}${isBottomDrawer ? ' (Drawer)' : ''}`}
              className={`rd-statusbar__bottom-btn ${
                isBottomOpen ? 'rd-statusbar__bottom-btn--active' : 'ws-themed-muted'
              } ${isBottomDrawer ? 'rd-statusbar__bottom-btn--drawer' : ''} ${
                isDraggingTab ? 'rd-statusbar__bottom-btn--droppable' : ''
              }`}
            >
              <Terminal
                className={`rd-icon-xs ${
                  isBottomDrawer ? 'rd-icon-teal' : 'rd-icon-accent'
                }`}
              />
              <span>
                {bottomLabel} ({bottomGroup ? bottomGroup.views.length : 0})
              </span>
              {isBottomDrawer && !isBottomOpen && (
                <span className="rd-statusbar__drawer-dot" />
              )}
            </button>
            {bottomGroup && bottomGroup.views.length > 0 && (
              <div className="rd-statusbar__bottom-tabs" role="group" aria-label={bottomLabel}>
                {bottomGroup.views.map(vId => {
                  const spec = views?.[vId];
                  const isViewActive =
                    isBottomOpen && bottomGroup.activeViewId === vId;
                  return (
                    <button
                      key={vId}
                      type="button"
                      aria-pressed={isViewActive}
                      data-reddokia-bottom-tab-id={vId}
                      onPointerDown={e => {
                        if (e.button === 0 && startDockDragSession) {
                          startDockDragSession(e, vId, bottomGroup.id, false);
                        }
                      }}
                      onClick={() => {
                        if (onActivateOrToggleEdgeView) {
                          onActivateOrToggleEdgeView(bottomGroup.id, vId);
                        } else {
                          toggleEdgeSlot('bottom');
                        }
                      }}
                      title={`${spec?.title || vId} (${bottomLabel})`}
                      className={`rd-statusbar__bottom-tab ${
                        isViewActive
                          ? 'rd-statusbar__bottom-tab--active'
                          : 'ws-themed-muted'
                      }`}
                    >
                      <ViewIcon name={spec?.icon} className="rd-icon-xs" />
                      <span className="rd-statusbar__bottom-tab-label">
                        {spec?.title || vId}
                      </span>
                      {spec?.badge !== undefined && spec.badge !== '' && (
                        <span className="rd-statusbar__bottom-tab-badge">
                          {spec.badge}
                        </span>
                      )}
                      {spec?.dirty && (
                        <span className="rd-statusbar__bottom-tab-dirty" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            <span className="rd-divider-v" aria-hidden="true" />
          </>
        )}
        <div className="rd-statusbar__active-info ws-themed-muted">
          <span className="rd-statusbar__active-label">{activeLabel}</span>
          <ChevronRight className="rd-icon-xs" />
          <span className="rd-statusbar__active-title">
            {activeViewTitle || activeGroupId}
          </span>
        </div>
        <span className="rd-divider-v rd-statusbar__lg-sep" aria-hidden="true" />
        <span className="rd-statusbar__panels-badge">
          <Zap className="rd-icon-xs" />
          <span>
            {panelsLabel}: {visibleGroupCount}
          </span>
        </span>
        {popoutWindows && popoutWindows.length > 0 && (
          <div className="rd-statusbar__popout-list">
            {popoutWindows.map(pw => {
              const spec = views?.[pw.viewId];
              const extraCount =
                pw.views && pw.views.length > 1 ? pw.views.length - 1 : 0;
              return (
                <button
                  key={pw.id || pw.viewId}
                  type="button"
                  onClick={() => onDockBackPopoutView?.(pw.viewId)}
                  title={
                    localeStrings?.dockBackToMainWindow ||
                    'Dock Back to Main Window'
                  }
                  className="rd-statusbar__popout-btn"
                >
                  <ExternalLink className="rd-icon-xs" />
                  <span>
                    {`${spec?.title || pw.viewId}${
                      extraCount > 0 ? ` (+${extraCount})` : ''
                    }`}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="rd-statusbar__right ws-themed-muted">
        {renderStatusBarRight && renderStatusBarRight({ controller })}
        <span className="rd-statusbar__sm-only">
          {activeTheme.label}
        </span>
        <span className="rd-divider-v rd-statusbar__sm-only" aria-hidden="true" />
        <span>
          {containerSize.width}×{containerSize.height}
        </span>
      </div>
    </footer>
  );
}
