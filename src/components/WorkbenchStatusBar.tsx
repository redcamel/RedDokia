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
  return (
    <footer className="ws-themed-header h-6 border-t px-3 flex items-center justify-between text-[11.5px] shrink-0 z-30 select-none">
      <div className="flex items-center gap-2.5 min-w-0">
        {showEdgeBars && bottomBarEnabled && (
          <>
            <button
              ref={el => {
                edgeBucketDomRefs.current.bottom = el;
              }}
              type="button"
              onClick={() => toggleEdgeSlot('bottom')}
              className={`h-[18px] px-1.5 rounded-[4px] flex items-center gap-1 font-mono text-[11px] transition-colors ${
                edgeGroups.bottom && !edgeGroups.bottom.collapsed
                  ? 'bg-[var(--rd-accent)]/20 text-[var(--rd-accent)] font-medium'
                  : 'ws-themed-muted hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-border)]/40'
              }`}
            >
              <Terminal className="w-3 h-3 text-[var(--rd-accent)]" />
              <span>Bottom ({edgeGroups.bottom ? edgeGroups.bottom.views.length : 0})</span>
            </button>
            <span className="h-3 w-px bg-[var(--rd-border)]" aria-hidden="true" />
          </>
        )}
        <div className="hidden md:flex items-center gap-1.5 ws-themed-muted truncate">
          <span className="text-[11px] opacity-75">Active</span>
          <ChevronRight className="w-3 h-3 opacity-50" />
          <span className="text-[var(--rd-text-main)] font-medium truncate">
            {activeViewTitle || activeGroupId}
          </span>
        </div>
        <span className="hidden lg:inline-block h-3 w-px bg-[var(--rd-border)]" aria-hidden="true" />
        <span className="hidden lg:flex items-center gap-1 text-emerald-500 font-medium tabular-nums">
          <Zap className="w-3 h-3" />
          <span>Panels: {visibleGroupCount}</span>
        </span>
      </div>
      <div className="flex items-center gap-2.5 shrink-0 font-mono text-[11px] ws-themed-muted tabular-nums">
        {renderStatusBarRight && renderStatusBarRight({ controller })}
        <span className="hidden sm:inline">
          {activeTheme.label}
        </span>
        <span className="hidden sm:inline-block h-3 w-px bg-[var(--rd-border)]" aria-hidden="true" />
        <span>
          {containerSize.width}×{containerSize.height}
        </span>
      </div>
    </footer>
  );
}
