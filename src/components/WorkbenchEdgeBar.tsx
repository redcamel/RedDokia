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
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;
  edgeGroups: EdgeGroupsScanResult;
  views: Record<string, RedDokiaViewSpec>;
  isDraggingTab: boolean;
  edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement | null>>;
  toggleGroupCollapse: (groupId: string) => void;
  onActivateOrToggleEdgeView?: (groupId: string, viewId: string) => void;
  startDockDragSession?: (
    e: React.PointerEvent<HTMLElement>,
    viewId: string,
    sourceGroupId: string,
    isGroupDrag?: boolean
  ) => void;
}

export function WorkbenchEdgeBar({
  side,
  showEdgeBars,
  edgeBarsState,
  edgeDrawerSlots,
  edgeGroups,
  views,
  isDraggingTab,
  edgeBucketDomRefs,
  toggleGroupCollapse,
  onActivateOrToggleEdgeView,
  startDockDragSession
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
  ) => {
    const isDrawerSlot = Boolean(edgeDrawerSlots?.[slot]);
    return (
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
            const isActive =
              !edgeGroup.collapsed && edgeGroup.activeViewId === vId;
            return (
              <button
                key={vId}
                type="button"
                aria-label={v?.title || vId}
                aria-expanded={isActive}
                onPointerDown={e => {
                  if (e.button === 0 && startDockDragSession) {
                    startDockDragSession(e, vId, edgeGroup.id, false);
                  }
                }}
                onClick={() => {
                  if (onActivateOrToggleEdgeView) {
                    onActivateOrToggleEdgeView(edgeGroup.id, vId);
                  } else {
                    toggleGroupCollapse(edgeGroup.id);
                  }
                }}
                className={`rd-edgebar__btn ${
                  isActive ? 'rd-edgebar__btn--active' : 'ws-themed-muted'
                } ${isDrawerSlot ? 'rd-edgebar__btn--drawer' : ''}`}
                title={`${v?.title || vId}${isDrawerSlot ? ' (Drawer)' : ''}`}
              >
                {isActive && (
                  <span
                    className={`rd-edgebar__indicator ${
                      isLeft
                        ? 'rd-edgebar__indicator--left'
                        : 'rd-edgebar__indicator--right'
                    } ${isDrawerSlot ? 'rd-edgebar__indicator--drawer' : ''}`}
                  />
                )}
                {isDrawerSlot && !isActive && (
                  <span className="rd-edgebar__drawer-dot" />
                )}
                <ViewIcon name={v?.icon} className="rd-icon-md" />
                {v?.dirty && <span className="rd-edgebar__dirty-dot" />}
                {v?.badge !== undefined && v.badge !== '' && (
                  <span className="rd-edgebar__badge">{v.badge}</span>
                )}
              </button>
            );
          })}
      </div>
    );
  };

  const showSeparator =
    isDraggingTab ||
    (Boolean(topGroup && topGroup.views.length > 0) &&
      Boolean(bottomGroup && bottomGroup.views.length > 0));

  return (
    <aside
      className={`ws-themed-stripe rd-edgebar ${
        isLeft ? 'rd-edgebar--left' : 'rd-edgebar--right'
      }`}
    >
      {renderBucket(topGroup, topSlot, false)}
      {showSeparator && <div className="rd-edgebar__sep" />}
      {renderBucket(bottomGroup, bottomSlot, true)}
    </aside>
  );
}
