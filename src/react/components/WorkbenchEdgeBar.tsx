import React from 'react';
import type {
  EdgeGroupsScanResult,
  EdgeSlot,
  GroupNode,
  RedDokiaViewSpec
} from '../../core/types';
import { ViewIcon } from './ViewIcon';

/**
 * Props for the {@link WorkbenchEdgeBar} component.
 * @ko {@link WorkbenchEdgeBar} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface WorkbenchEdgeBarProps {
  /**
   * Which vertical perimeter rail this bar renders (`'left'` or `'right'`).
   * @ko 렌더링할 수직 외곽 레일 위치(`'left'` 또는 `'right'`)입니다.
   */
  side: 'left' | 'right';
  showEdgeBars: boolean;
  edgeBarsState: { left: boolean; right: boolean; bottom: boolean };
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;
  edgeGroups: EdgeGroupsScanResult;
  views: Record<string, RedDokiaViewSpec>;
  isDraggingTab: boolean;
  /**
   * Ref map storing bucket DOM elements used as drop targets when dragging tabs onto edge slots.
   * @ko 탭을 외곽 슬롯으로 드래그 도킹할 때 히트 테스트 대상으로 사용되는 버킷 DOM 엘리먼트 ref 맵입니다.
   */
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

/**
 * Vertical activity rail on the left or right workbench perimeter hosting upper and lower edge-slot tool buttons.
 * @ko 워크벤치 좌·우측 외곽에서 상단·하단 엣지 슬롯 도구 버튼과 드롭 버킷을 렌더링하는 수직 사이드 레일 컴포넌트입니다.
 *
 * @param props - Rail side, scanned edge groups, drawer flags, and toggle/drag handlers.
 * @ko @param props - 레일 방향, 스캔된 외곽 그룹 정보, 드로어 슬롯 상태 및 토글·드래그 핸들러 속성입니다.
 * @returns Rendered `<aside>` rail element, or `null` when hidden.
 * @ko @returns 렌더링된 `<aside>` 레일 엘리먼트를 반환하며, 비활성 상태일 때는 `null`을 반환합니다.
 */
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
                  isActive ? 'rd-edgebar__btn--active' : ''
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
      className={`rd-edgebar ${
        isLeft ? 'rd-edgebar--left' : 'rd-edgebar--right'
      }`}
    >
      {renderBucket(topGroup, topSlot, false)}
      {showSeparator && <div className="rd-edgebar__sep" />}
      {renderBucket(bottomGroup, bottomSlot, true)}
    </aside>
  );
}
