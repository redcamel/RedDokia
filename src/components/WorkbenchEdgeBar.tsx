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
      className={`rd-edgebar__bucket ${
        alignBottom ? 'rd-edgebar__bucket--bottom' : ''
      } ${isDraggingTab ? 'rd-edgebar__bucket--droppable' : ''}`}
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
              className={`rd-edgebar__btn ${
                isActive ? 'rd-edgebar__btn--active' : 'ws-themed-muted'
              }`}
              title={v?.title || vId}
            >
              {isActive && (
                <span
                  className={`rd-edgebar__indicator ${
                    isLeft
                      ? 'rd-edgebar__indicator--left'
                      : 'rd-edgebar__indicator--right'
                  }`}
                />
              )}
              <ViewIcon name={v?.icon} className="rd-icon-md" />
            </button>
          );
        })}
    </div>
  );

  return (
    <aside
      className={`ws-themed-stripe rd-edgebar ${
        isLeft ? 'rd-edgebar--left' : 'rd-edgebar--right'
      }`}
    >
      {renderBucket(topGroup, topSlot, false)}
      <div className="rd-edgebar__sep" />
      {renderBucket(bottomGroup, bottomSlot, true)}
    </aside>
  );
}
