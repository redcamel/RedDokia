import React, { useCallback, useRef } from 'react';
import type {
  DockZone,
  EdgeSlot,
  GroupNode,
  Rect,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaViewSpec,
  SplitNode
} from '../types';
import { createDockHitTargetBuffer, hitTestDockTarget } from '../core/hitTester';
import {
  closeViewByIdInTree,
  dockGroupToRootEdgeInTree,
  dockGroupToTargetInTree,
  reorderGroupViewInTree
} from '../core/treeOps';

export interface UseDockDragSessionParams {
  containerSize: { width: number; height: number };
  groupRects: Record<string, Rect & { node: GroupNode; collapsed: boolean }>;
  views: Record<string, RedDokiaViewSpec>;
  pinnedViewIds: ReadonlySet<string>;
  liveStateRef: React.MutableRefObject<RedDokiaLayoutState>;
  workbenchContainerRef: React.MutableRefObject<HTMLElement | null>;
  edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement | null>>;
  tabListDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  dropPreviewDomRef: React.MutableRefObject<HTMLDivElement | null>;
  dropPreviewLabelDomRef: React.MutableRefObject<HTMLSpanElement | null>;
  dragGhostDomRef: React.MutableRefObject<HTMLDivElement | null>;
  setDraggingTabInfo: React.Dispatch<
    React.SetStateAction<{
      viewId: string;
      sourceGroupId: string;
      isGroupDrag?: boolean;
    } | null>
  >;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
  fallbackTreeFactory: () => SplitNode;
  removeViewFromFloatingList: (
    floatingList: RedDokiaFloatingGroup[] | undefined,
    viewId: string
  ) => RedDokiaFloatingGroup[] | undefined;
  dockViewToEdge: (viewId: string, slot: EdgeSlot) => void;
  dockViewToRootEdge: (viewId: string, zone: Exclude<DockZone, 'center'>) => void;
  dockViewToTarget: (viewId: string, targetGroupId: string, zone: DockZone) => void;
  closeViewById: (viewId: string) => void;
  showToast: (msg: string) => void;
}

/**
 * SPEC 08, SPEC 14, SPEC 19: 개별 탭 및 그룹 통째 드래그 도킹 세션, 실측 탭 스냅 및 실시간 픽셀 치수 HUD 훅
 */
export function useDockDragSession({
  containerSize,
  groupRects,
  views,
  pinnedViewIds,
  liveStateRef,
  workbenchContainerRef,
  edgeBucketDomRefs,
  tabListDomRefs,
  dropPreviewDomRef,
  dropPreviewLabelDomRef,
  dragGhostDomRef,
  setDraggingTabInfo,
  setLayoutState,
  fallbackTreeFactory,
  removeViewFromFloatingList,
  dockViewToEdge,
  dockViewToRootEdge,
  dockViewToTarget,
  closeViewById,
  showToast
}: UseDockDragSessionParams) {
  const hitTargetBufferRef = useRef(createDockHitTargetBuffer());

  const startDockDragSession = useCallback(
    (
      e: React.PointerEvent<HTMLElement>,
      viewId: string,
      sourceGroupId: string,
      isGroupDrag = false
    ) => {
      const startX = e.clientX;
      const startY = e.clientY;
      let isDragging = false;

      const detectEdgeSlotAtPoint = (
        clientX: number,
        clientY: number
      ): EdgeSlot | null => {
        const buckets = edgeBucketDomRefs.current;
        const slots: EdgeSlot[] = [
          'left-top',
          'left-bottom',
          'right-top',
          'right-bottom',
          'bottom'
        ];
        for (let i = 0; i < slots.length; i++) {
          const slot = slots[i];
          const el = buckets[slot];
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (
            clientX >= r.left &&
            clientX <= r.right &&
            clientY >= r.top &&
            clientY <= r.bottom
          ) {
            return slot;
          }
        }
        return null;
      };

      const onPointerMove = (moveEvent: PointerEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        if (!isDragging) {
          if (dx * dx + dy * dy < 36) return;
          isDragging = true;
          setDraggingTabInfo({ viewId, sourceGroupId, isGroupDrag });
        }

        const ghostEl = dragGhostDomRef.current;
        if (ghostEl) {
          ghostEl.style.transform = `translate3d(${moveEvent.clientX + 12}px, ${
            moveEvent.clientY + 12
          }px, 0)`;
          ghostEl.style.display = 'flex';
        }

        const mainEl = workbenchContainerRef.current;
        if (!mainEl) return;
        const mainRect = mainEl.getBoundingClientRect();
        const localX = moveEvent.clientX - mainRect.left;
        const localY = moveEvent.clientY - mainRect.top;
        const hoveredEdge = isGroupDrag
          ? null
          : detectEdgeSlotAtPoint(moveEvent.clientX, moveEvent.clientY);

        const hit = hitTestDockTarget(
          localX,
          localY,
          containerSize.width,
          containerSize.height,
          groupRects,
          hoveredEdge,
          hitTargetBufferRef.current,
          liveStateRef.current.floatingGroups,
          sourceGroupId,
          isGroupDrag
        );

        // 실측 DOM 탭 경계 기반 정밀 탭 삽입 스냅 보정 (개별 탭 드래그 시)
        if (!isGroupDrag && hit.kind === 'tab-bar' && hit.groupId) {
          const tabListEl = tabListDomRefs.current[hit.groupId];
          const gRect = groupRects[hit.groupId];
          if (tabListEl && gRect) {
            const tabChildren = tabListEl.children;
            const tabCount = tabChildren.length;
            let measuredIdx = tabCount;
            let indicatorClientX = gRect.left + mainRect.left + 6;

            if (tabCount > 0) {
              for (let i = 0; i < tabCount; i++) {
                const tabEl = tabChildren[i] as HTMLElement;
                const tr = tabEl.getBoundingClientRect();
                const midX = tr.left + tr.width * 0.5;
                if (moveEvent.clientX < midX) {
                  measuredIdx = i;
                  indicatorClientX = tr.left - 2;
                  break;
                }
                if (i === tabCount - 1) {
                  measuredIdx = tabCount;
                  indicatorClientX = tr.right + 1;
                }
              }
            }

            hit.tabInsertIndex = measuredIdx;
            const clampedLocalX = Math.max(
              gRect.left + 2,
              Math.min(
                gRect.left + gRect.width - 6,
                Math.round(indicatorClientX - mainRect.left)
              )
            );
            hit.previewRect.left = clampedLocalX;
          }
        }

        // SPEC 08 & SPEC 14: Direct-DOM 도킹 프리뷰 스마트 HUD 라벨 및 실시간 픽셀 치수 갱신 (Zero-Allocation)
        const previewEl = dropPreviewDomRef.current;
        const labelEl = dropPreviewLabelDomRef.current;
        if (previewEl) {
          if (
            hit.kind === 'none' ||
            (isGroupDrag &&
              hit.groupId === sourceGroupId &&
              hit.kind !== 'root-zone')
          ) {
            previewEl.style.display = 'none';
          } else {
            previewEl.style.display = 'flex';
            previewEl.style.top = `${hit.previewRect.top}px`;
            previewEl.style.left = `${hit.previewRect.left}px`;
            previewEl.style.width = `${hit.previewRect.width}px`;
            previewEl.style.height = `${hit.previewRect.height}px`;

            if (labelEl) {
              if (hit.kind === 'tab-bar' && !isGroupDrag) {
                labelEl.style.display = 'none';
              } else {
                labelEl.style.display = 'inline-block';
                const pw = hit.previewRect.width;
                const ph = hit.previewRect.height;
                const dimText = `${pw} × ${ph} px`;
                if (hit.kind === 'edge-slot' && hit.edgeSlot) {
                  labelEl.textContent = `EDGE DOCK · ${hit.edgeSlot.toUpperCase()} (${dimText})`;
                } else if (hit.kind === 'root-zone' && hit.zone) {
                  labelEl.textContent = `ROOT SPLIT · FULL ${hit.zone.toUpperCase()} (${dimText})`;
                } else if (hit.kind === 'floating-group') {
                  labelEl.textContent = `MERGE INTO FLOATING WINDOW (${dimText})`;
                } else if (hit.kind === 'group-zone' && hit.zone) {
                  if (hit.zone === 'center') {
                    labelEl.textContent = isGroupDrag
                      ? `SWAP GROUPS · 위치 맞바꾸기 (${dimText})`
                      : `MERGE INTO TAB GROUP (${dimText})`;
                  } else {
                    labelEl.textContent = isGroupDrag
                      ? `MOVE GROUP · SPLIT ${hit.zone.toUpperCase()} (${dimText})`
                      : `SPLIT ${hit.zone.toUpperCase()} (${dimText})`;
                  }
                } else if (isGroupDrag && hit.kind === 'tab-bar') {
                  labelEl.textContent = `SWAP GROUPS · 위치 맞바꾸기 (${dimText})`;
                }
              }
            }
          }
        }
      };

      const onPointerUp = () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);

        const previewEl = dropPreviewDomRef.current;
        if (previewEl) previewEl.style.display = 'none';
        const ghostEl = dragGhostDomRef.current;
        if (ghostEl) ghostEl.style.display = 'none';

        if (!isDragging) return;
        setDraggingTabInfo(null);

        const hit = hitTargetBufferRef.current;

        if (isGroupDrag) {
          if (hit.kind === 'root-zone' && hit.zone && hit.zone !== 'center') {
            const zone = hit.zone;
            setLayoutState(prev => {
              const res = dockGroupToRootEdgeInTree(
                prev.rootGrid,
                sourceGroupId,
                zone,
                fallbackTreeFactory
              );
              return {
                ...prev,
                activeGroupId: res.activeGroupId,
                maximizedGroupId: null,
                rootGrid: res.rootGrid
              };
            });
            showToast(
              `그룹 전체가 최외곽 [${zone.toUpperCase()}] 영역으로 이동되었습니다.`
            );
          } else if (
            (hit.kind === 'group-zone' || hit.kind === 'tab-bar') &&
            hit.groupId &&
            hit.groupId !== sourceGroupId
          ) {
            const targetGroupId = hit.groupId;
            const zone: DockZone =
              hit.kind === 'tab-bar' ? 'center' : hit.zone || 'center';
            setLayoutState(prev => {
              const res = dockGroupToTargetInTree(
                prev.rootGrid,
                sourceGroupId,
                targetGroupId,
                zone,
                fallbackTreeFactory
              );
              return {
                ...prev,
                activeGroupId: res.activeGroupId,
                maximizedGroupId: null,
                rootGrid: res.rootGrid
              };
            });
            showToast(
              zone === 'center'
                ? '두 그룹의 위치가 맞바뀌었습니다 (Swapped).'
                : `그룹 전체가 [${zone.toUpperCase()}] 분할 영역으로 이동되었습니다.`
            );
          }
          return;
        }

        if (hit.kind === 'edge-slot' && hit.edgeSlot) {
          dockViewToEdge(viewId, hit.edgeSlot);
          showToast(
            `'${views[viewId]?.title || viewId}' 탭이 [${hit.edgeSlot}] 슬롯에 도킹되었습니다.`
          );
        } else if (
          hit.kind === 'root-zone' &&
          hit.zone &&
          hit.zone !== 'center'
        ) {
          dockViewToRootEdge(viewId, hit.zone);
          showToast(
            `'${views[viewId]?.title || viewId}' 탭이 워크벤치 최외곽 [${hit.zone.toUpperCase()}] 전체 분할 영역에 도킹되었습니다.`
          );
        } else if (hit.kind === 'floating-group' && hit.groupId) {
          const targetFloatingId = hit.groupId;
          setLayoutState(prev => {
            const nextRoot = closeViewByIdInTree(
              prev.rootGrid,
              viewId,
              fallbackTreeFactory
            );
            const cleaned =
              removeViewFromFloatingList(prev.floatingGroups, viewId) || [];
            let maxZ = 0;
            for (let i = 0; i < cleaned.length; i++) {
              if (cleaned[i].zOrder > maxZ) maxZ = cleaned[i].zOrder;
            }
            const mergedFloating = cleaned.map(fg => {
              if (fg.id !== targetFloatingId) return fg;
              const nextViews = fg.views.includes(viewId)
                ? fg.views
                : [...fg.views, viewId];
              return {
                ...fg,
                views: nextViews,
                activeViewId: viewId,
                zOrder: maxZ + 1
              };
            });
            return {
              ...prev,
              activeGroupId: targetFloatingId,
              maximizedGroupId: null,
              rootGrid: nextRoot,
              floatingGroups: mergedFloating
            };
          });
          showToast(
            `'${views[viewId]?.title || viewId}' 탭이 플로팅 창에 병합되었습니다.`
          );
        } else if (
          hit.kind === 'tab-bar' &&
          hit.groupId &&
          hit.tabInsertIndex !== null
        ) {
          const targetGroupId = hit.groupId;
          const targetIndex = hit.tabInsertIndex;
          setLayoutState(prev => {
            const nextFloating = removeViewFromFloatingList(
              prev.floatingGroups,
              viewId
            );
            return {
              ...prev,
              activeGroupId: targetGroupId,
              maximizedGroupId: null,
              floatingGroups: nextFloating,
              rootGrid: reorderGroupViewInTree(
                prev.rootGrid,
                targetGroupId,
                viewId,
                targetIndex,
                fallbackTreeFactory,
                pinnedViewIds
              )
            };
          });
        } else if (hit.kind === 'group-zone' && hit.groupId && hit.zone) {
          if (hit.groupId === sourceGroupId && hit.zone === 'center') return;
          dockViewToTarget(viewId, hit.groupId, hit.zone);
        }
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    },
    [
      containerSize,
      groupRects,
      views,
      pinnedViewIds,
      liveStateRef,
      workbenchContainerRef,
      edgeBucketDomRefs,
      tabListDomRefs,
      dropPreviewDomRef,
      dropPreviewLabelDomRef,
      dragGhostDomRef,
      setDraggingTabInfo,
      setLayoutState,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      dockViewToEdge,
      dockViewToRootEdge,
      dockViewToTarget,
      showToast
    ]
  );

  const handleTabPointerDown = useCallback(
    (
      e: React.PointerEvent<HTMLDivElement>,
      viewId: string,
      sourceGroupId: string
    ) => {
      if (e.button === 1) {
        if (views[viewId]?.closable !== false && !views[viewId]?.pinned) {
          e.preventDefault();
          e.stopPropagation();
          closeViewById(viewId);
        }
        return;
      }
      if (e.button !== 0) return;
      const targetEl = e.target as HTMLElement;
      if (targetEl.closest('button')) return;
      startDockDragSession(e, viewId, sourceGroupId, false);
    },
    [views, closeViewById, startDockDragSession]
  );

  return {
    startDockDragSession,
    handleTabPointerDown
  };
}
