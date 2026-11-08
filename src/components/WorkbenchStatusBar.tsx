import React from 'react';
import { ChevronRight, Terminal, Zap } from 'lucide-react';
import type {
  EdgeGroupsScanResult,
  EdgeSlot,
  RedDokiaController,
  RedDokiaTheme
} from '../types';

export interface WorkbenchStatusBarProps {
  showEdgeBars: boolean;
  bottomBarEnabled: boolean;
  edgeGroups: EdgeGroupsScanResult;
  edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement | null>>;
  activeGroupId: string;
  activeViewTitle: string;
  visibleGroupCount: number;
  activeTheme: RedDokiaTheme;
  containerSize: { width: number; height: number };
  controller: RedDokiaController;
  toggleEdgeSlot: (slot: EdgeSlot) => void;
  renderStatusBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
}

export function WorkbenchStatusBar({
  showEdgeBars,
  bottomBarEnabled,
  edgeGroups,
  edgeBucketDomRefs,
  activeGroupId,
  activeViewTitle,
  visibleGroupCount,
  activeTheme,
  containerSize,
  controller,
  toggleEdgeSlot,
  renderStatusBarRight
}: WorkbenchStatusBarProps) {
  const isBottomOpen = Boolean(edgeGroups.bottom && !edgeGroups.bottom.collapsed);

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
              onClick={() => toggleEdgeSlot('bottom')}
              className={`rd-statusbar__bottom-btn ${
                isBottomOpen ? 'rd-statusbar__bottom-btn--active' : 'ws-themed-muted'
              }`}
            >
              <Terminal className="rd-icon-xs rd-icon-accent" />
              <span>Bottom ({edgeGroups.bottom ? edgeGroups.bottom.views.length : 0})</span>
            </button>
            <span className="rd-divider-v" aria-hidden="true" />
          </>
        )}
        <div className="rd-statusbar__active-info ws-themed-muted">
          <span className="rd-statusbar__active-label">Active</span>
          <ChevronRight className="rd-icon-xs" />
          <span className="rd-statusbar__active-title">
            {activeViewTitle || activeGroupId}
          </span>
        </div>
        <span className="rd-divider-v rd-statusbar__lg-sep" aria-hidden="true" />
        <span className="rd-statusbar__panels-badge">
          <Zap className="rd-icon-xs" />
          <span>Panels: {visibleGroupCount}</span>
        </span>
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
