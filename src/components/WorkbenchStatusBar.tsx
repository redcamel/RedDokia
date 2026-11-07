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
    <footer className="ws-themed-header h-7 border-t px-2.5 flex items-center justify-between text-xs shrink-0 z-30 select-none">
      <div className="flex items-center gap-2 min-w-0">
        {showEdgeBars && bottomBarEnabled && (
          <button
            ref={el => {
              edgeBucketDomRefs.current.bottom = el;
            }}
            type="button"
            onClick={() => toggleEdgeSlot('bottom')}
            className={`px-2 py-0.5 rounded flex items-center gap-1 font-mono transition-colors ${
              edgeGroups.bottom && !edgeGroups.bottom.collapsed
                ? 'bg-[#3574F0]/25 text-[#3574F0] border border-[#3574F0]/40'
                : 'ws-themed-muted hover:bg-[#3574F0]/15'
            }`}
          >
            <Terminal className="w-3 h-3 text-[#3574F0]" />
            <span>Bottom ({edgeGroups.bottom ? edgeGroups.bottom.views.length : 0})</span>
          </button>
        )}
        <span className="ws-themed-muted opacity-50">|</span>
        <div className="hidden md:flex items-center gap-1 ws-themed-muted font-mono truncate">
          <span>{activeGroupId}</span>
          <ChevronRight className="w-3 h-3 opacity-60" />
          <span
            style={{ color: activeTheme.textMain }}
            className="font-medium"
          >
            {activeViewTitle}
          </span>
        </div>
        <span className="hidden lg:inline ws-themed-muted opacity-50">|</span>
        <span className="hidden lg:flex items-center gap-1 text-emerald-500 font-medium">
          <Zap className="w-3 h-3" />
          <span>Groups: {visibleGroupCount}</span>
        </span>
      </div>
      <div className="flex items-center gap-2.5 shrink-0 font-mono text-[11px] ws-themed-muted">
        {renderStatusBarRight && renderStatusBarRight({ controller })}
        <span className="hidden sm:inline">
          Theme: {activeTheme.label}
        </span>
        <span className="hidden sm:inline opacity-50">|</span>
        <span>
          {containerSize.width}×{containerSize.height}
        </span>
      </div>
    </footer>
  );
}
