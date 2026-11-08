import React from 'react';
import type {
  EdgeGroupsScanResult,
  EdgeSlot,
  GroupNode,
  RedDokiaViewSpec
} from '../types';
import { ViewIcon } from './ViewIcon';

export interface WorkbenchEdgeBarProps {
  side: 'left' | 'right';
  showEdgeBars: boolean;
  edgeBarsState: { left: boolean; right: boolean; bottom: boolean };
  edgeGroups: EdgeGroupsScanResult;
  views: Record<string, RedDokiaViewSpec>;
  isDraggingTab: boolean;
  edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement | null>>;
  toggleGroupCollapse: (groupId: string) => void;
}

export function WorkbenchEdgeBar({
  side,
  showEdgeBars,
  edgeBarsState,
  edgeGroups,
  views,
  isDraggingTab,
  edgeBucketDomRefs,
  toggleGroupCollapse
}: WorkbenchEdgeBarProps) {
  if (!showEdgeBars) return null;
  const isLeft = side === 'left';
  if (isLeft && !edgeBarsState.left) return null;
  if (!isLeft && !edgeBarsState.right) return null;

  const topSlot: EdgeSlot = isLeft ? 'left-top' : 'right-top';
  const bottomSlot: EdgeSlot = isLeft ? 'left-bottom' : 'right-bottom';
  const topGroup = isLeft ? edgeGroups.leftTop : edgeGroups.rightTop;
  const bottomGroup = isLeft ? edgeGroups.leftBottom : edgeGroups.rightBottom;

  const renderBucket = (
    edgeGroup: GroupNode | null,
    slot: EdgeSlot,
    alignBottom = false
  ) => (
    <div
      ref={el => {
        edgeBucketDomRefs.current[slot] = el;
      }}
      className={`flex-1 w-full flex flex-col items-center ${
        alignBottom ? 'justify-end' : 'justify-start'
      } py-1 gap-1 rounded-[6px] transition-colors ${
        isDraggingTab ? 'hover:bg-[var(--rd-accent)]/15' : ''
      }`}
    >
      {edgeGroup &&
        edgeGroup.views.map(vId => {
          const v = views[vId];
          const isActive = !edgeGroup.collapsed && edgeGroup.activeViewId === vId;
          return (
            <button
              key={vId}
              type="button"
              onClick={() => toggleGroupCollapse(edgeGroup.id)}
              className={`relative w-8 h-8 rounded-[7px] flex items-center justify-center transition-all ${
                isActive
                  ? 'bg-[var(--rd-accent)]/15 text-[var(--rd-accent)]'
                  : 'ws-themed-muted hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-border)]/40'
              }`}
              title={v?.title || vId}
            >
              {isActive && (
                <span
                  className={`absolute ${
                    isLeft ? '-left-1' : '-right-1'
                  } top-1/2 -translate-y-1/2 w-[2.5px] h-4 rounded-full bg-[var(--rd-accent)]`}
                />
              )}
              <ViewIcon name={v?.icon} className="w-4 h-4" />
            </button>
          );
        })}
    </div>
  );

  return (
    <aside
      className={`ws-themed-stripe w-10 ${
        isLeft ? 'border-r' : 'border-l'
      } flex flex-col justify-between items-center py-1.5 px-1 shrink-0 z-20 select-none`}
    >
      {renderBucket(topGroup, topSlot, false)}
      <div
        style={{ backgroundColor: 'var(--rd-border, #393B40)' }}
        className="w-5 h-px my-1 opacity-60"
      />
      {renderBucket(bottomGroup, bottomSlot, true)}
    </aside>
  );
}
