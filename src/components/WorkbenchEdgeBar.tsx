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
    label: string
  ) => (
    <div
      ref={el => {
        edgeBucketDomRefs.current[slot] = el;
      }}
      className={`flex-1 w-full flex flex-col items-center py-1.5 gap-1.5 rounded transition-colors ${
        isDraggingTab ? 'hover:bg-[#3574F0]/20' : ''
      }`}
    >
      <div className="text-[10px] font-mono ws-themed-muted">{label}</div>
      {edgeGroup &&
        edgeGroup.views.map(vId => {
          const v = views[vId];
          const isActive = !edgeGroup.collapsed && edgeGroup.activeViewId === vId;
          return (
            <button
              key={vId}
              type="button"
              onClick={() => toggleGroupCollapse(edgeGroup.id)}
              className={`p-2 rounded-lg transition-all ${
                isActive
                  ? 'bg-[#3574F0]/25 text-[#3574F0] border border-[#3574F0]/40'
                  : 'ws-themed-muted hover:bg-[#3574F0]/15'
              }`}
              title={v?.title || vId}
            >
              <ViewIcon name={v?.icon} className="w-4 h-4" />
            </button>
          );
        })}
    </div>
  );

  return (
    <aside
      className={`ws-themed-stripe w-12 ${
        isLeft ? 'border-r' : 'border-l'
      } flex flex-col justify-between items-center py-1 px-0.5 shrink-0 z-20`}
    >
      {renderBucket(topGroup, topSlot, isLeft ? 'L-TOP' : 'R-TOP')}
      <div
        style={{ backgroundColor: 'var(--rd-border, #393B40)' }}
        className="w-8 h-px my-1"
      />
      {renderBucket(bottomGroup, bottomSlot, isLeft ? 'L-BTM' : 'R-BTM')}
    </aside>
  );
}
