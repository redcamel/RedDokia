import React, { useCallback, useRef } from 'react';
import type {
  DockZone,
  EdgeSlot,
  GroupGeometry,
  Rect,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaLocaleStrings,
  RedDokiaViewSpec,
  SplitNode
} from '../../core/types';
import { createDockHitTargetBuffer, hitTestDockTarget } from '../../core/hitTester';
import { applyTabDragEdgeAutoScroll } from '../../core/tabScrollErgonomics';
import {
  closeViewByIdInTree,
  dockGroupToRootEdgeInTree,
  dockGroupToTargetInTree,
  reorderGroupViewInTree
} from '../../core/treeOps';
import { normalizeFloatingZOrders } from './useFloatingWindowHandlers';

const _STATIC_EDGE_SLOTS: readonly EdgeSlot[] = [
  'left-top',
  'left-bottom',
  'right-top',
  'right-bottom',
  'bottom'
];

/**
 * Parameters for the {@link useDockDragSession} hook.
 * @ko {@link useDockDragSession} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseDockDragSessionParams {
  containerSize: { width: number; height: number };
  groupRects: Record<string, GroupGeometry>;
  views: Record<string, RedDokiaViewSpec>;
  /**
   * Set of pinned view IDs used to clamp tab insertion indices within pinned/unpinned partitions.
   * @ko 탭 삽입 위치를 고정 탭 영역과 일반 탭 영역 경계 내로 제한하기 위한 고정 뷰 ID 집합입니다.
   */
  pinnedViewIds: ReadonlySet<string>;
  /**
   * Mutable ref holding the latest layout state for synchronous access during pointer move events.
   * @ko 포인터 이동 중 최신 레이아웃 상태를 동기적으로 참조하기 위한 ref입니다.
   */
  liveStateRef: React.MutableRefObject<RedDokiaLayoutState>;
  workbenchContainerRef: React.MutableRefObject<HTMLElement | null>;
  edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement | null>>;
  tabListDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  dropPreviewDomRef: React.MutableRefObject<HTMLDivElement | null>;
  dropPreviewLabelDomRef: React.MutableRefObject<HTMLSpanElement | null>;
  tabInsertPinDomRef?: React.MutableRefObject<HTMLDivElement | null>;
  compassClusterDomRef?: React.MutableRefObject<HTMLDivElement | null>;
  compassRootDomRef?: React.MutableRefObject<HTMLDivElement | null>;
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
  floatView: (viewId: string, rect?: Partial<Rect>) => void;
  floatGroup?: (groupId: string, rect?: Partial<Rect>) => void;
  closeViewById: (viewId: string) => void;
  showToast: (msg: string) => void;
  localeStrings?: RedDokiaLocaleStrings;
}

/**
 * Manages pointer-driven tab and group drag-and-drop docking sessions.
 * @ko 포인터 기반의 개별 탭 및 그룹 전체 드래그 앤 드롭 도킹 세션을 관리하는 훅입니다.
 *
 * @remarks
 * Updates the drag ghost, drop preview rectangle, tab insertion pin, and compass overlays via direct DOM style mutations during pointer movement, committing React state only on drop.
 * @ko @remarks
 * 드래그 중에는 고스트 엘리먼트, 드롭 프리뷰 영역, 탭 삽입 핀, 나침반 오버레이를 직접 DOM 스타일 조작으로 갱신하여 리렌더링 부하를 방지하고 드롭 시점에만 React 상태를 커밋합니다.
 *
 * @param params - Configuration refs, geometry maps, and layout mutation callbacks.
 * @ko @param params - 도킹 히트 테스트에 필요한 DOM ref, 지오메트리 맵 및 레이아웃 변이 콜백 객체입니다.
 * @returns Pointer session starters for custom drag handles and tab headers.
 * @ko @returns 커스텀 드래그 핸들 및 탭 헤더에 바인딩할 포인터 세션 시작 핸들러들을 반환합니다.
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
  tabInsertPinDomRef,
  compassClusterDomRef,
  compassRootDomRef,
  dragGhostDomRef,
  setDraggingTabInfo,
  setLayoutState,
  fallbackTreeFactory,
  removeViewFromFloatingList,
  dockViewToEdge,
  dockViewToRootEdge,
  dockViewToTarget,
  floatView,
  floatGroup,
  closeViewById,
  showToast,
  localeStrings
}: UseDockDragSessionParams) {
  // Preallocated buffer reused across pointermove ticks to avoid per-frame object allocations.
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
      let lastClientX = startX;
      let lastClientY = startY;
      let isAltPressed = e.altKey;
      let isDragging = false;
      let autoScrollRafId = 0;

      const scheduleStationaryEdgeAutoScroll = (tabListEl: HTMLElement) => {
        if (autoScrollRafId !== 0) return;
        const rect = tabListEl.getBoundingClientRect();
        const edgeThreshold = 36;
        const nearLeft =
          lastClientX >= rect.left &&
          lastClientX < rect.left + edgeThreshold &&
          tabListEl.scrollLeft > 0;
        const nearRight =
          lastClientX <= rect.right &&
          lastClientX > rect.right - edgeThreshold &&
          tabListEl.scrollLeft + tabListEl.clientWidth < tabListEl.scrollWidth;
        if (!nearLeft && !nearRight) return;

        autoScrollRafId = requestAnimationFrame(() => {
          autoScrollRafId = 0;
          if (!isDragging) return;
          evaluateDragAtPointer(lastClientX, lastClientY, isAltPressed);
        });
      };

      const detectEdgeSlotAtPoint = (
        clientX: number,
        clientY: number
      ): EdgeSlot | null => {
        const buckets = edgeBucketDomRefs.current;
        for (let i = 0; i < _STATIC_EDGE_SLOTS.length; i++) {
          const slot = _STATIC_EDGE_SLOTS[i];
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

      const evaluateDragAtPointer = (
        clientX: number,
        clientY: number,
        altHeld: boolean
      ) => {
        const ghostEl = dragGhostDomRef.current;
        if (ghostEl) {
          ghostEl.style.transform = `translate3d(${clientX + 12}px, ${
            clientY + 12
          }px, 0)`;
          ghostEl.style.display = 'flex';
        }

        const mainEl = workbenchContainerRef.current;
        if (!mainEl) return;
        const mainRect = mainEl.getBoundingClientRect();
        const localX = clientX - mainRect.left;
        const localY = clientY - mainRect.top;
        const hoveredEdge =
          isGroupDrag || altHeld
            ? null
            : detectEdgeSlotAtPoint(clientX, clientY);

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
          isGroupDrag,
          altHeld
        );

        if (!isGroupDrag && hit.kind === 'tab-bar' && hit.groupId) {
          const tabListEl = tabListDomRefs.current[hit.groupId];
          let hostLeft = 0;
          let hostWidth = 0;
          const gRect = groupRects[hit.groupId];
          if (gRect) {
            hostLeft = gRect.left;
            hostWidth = gRect.width;
          } else if (liveStateRef.current.floatingGroups) {
            for (
              let i = 0;
              i < liveStateRef.current.floatingGroups.length;
              i++
            ) {
              const fg = liveStateRef.current.floatingGroups[i];
              if (fg.id === hit.groupId) {
                hostLeft = fg.maximized ? 0 : fg.left;
                hostWidth = fg.maximized ? containerSize.width : fg.width;
                break;
              }
            }
          }

          if (tabListEl && hostWidth > 0) {
            applyTabDragEdgeAutoScroll(tabListEl, clientX);
            scheduleStationaryEdgeAutoScroll(tabListEl);
            const rawChildren = tabListEl.children;
            let tabIdx = 0;
            let measuredIdx = 0;
            let indicatorClientX = hostLeft + mainRect.left + 6;
            let foundBefore = false;

            for (let i = 0; i < rawChildren.length; i++) {
              const childEl = rawChildren[i] as HTMLElement;
              if (childEl.getAttribute('data-reddokia-tab') !== 'true') {
                continue;
              }
              const tr = childEl.getBoundingClientRect();
              const midX = tr.left + tr.width * 0.5;
              if (!foundBefore && clientX < midX) {
                measuredIdx = tabIdx;
                indicatorClientX = tr.left - 2;
                foundBefore = true;
              }
              tabIdx += 1;
              if (!foundBefore) {
                measuredIdx = tabIdx;
                indicatorClientX = tr.right + 1;
              }
            }

            hit.tabInsertIndex = measuredIdx;
            const clampedLocalX = Math.max(
              hostLeft + 2,
              Math.min(
                hostLeft + hostWidth - 6,
                Math.round(indicatorClientX - mainRect.left)
              )
            );
            hit.previewRect.left = clampedLocalX;
          }
        } else if (autoScrollRafId !== 0) {
          cancelAnimationFrame(autoScrollRafId);
          autoScrollRafId = 0;
        }

        const previewEl = dropPreviewDomRef.current;
        const labelEl = dropPreviewLabelDomRef.current;
        const pinEl = tabInsertPinDomRef?.current;
        const isTabBarInsert = hit.kind === 'tab-bar' && !isGroupDrag;
        const isSelfCenterNoOp =
          !isGroupDrag &&
          hit.kind === 'group-zone' &&
          hit.groupId === sourceGroupId &&
          hit.zone === 'center';

        if (pinEl) {
          if (isTabBarInsert) {
            pinEl.style.display = 'block';
            pinEl.style.top = `${hit.previewRect.top}px`;
            pinEl.style.left = `${hit.previewRect.left}px`;
            pinEl.style.height = `${hit.previewRect.height}px`;
          } else {
            pinEl.style.display = 'none';
          }
        }

        if (previewEl) {
          if (
            hit.kind === 'none' ||
            isTabBarInsert ||
            (isGroupDrag &&
              hit.groupId === sourceGroupId &&
              hit.kind !== 'root-zone')
          ) {
            previewEl.style.display = 'none';
          } else {
            const wasHidden = previewEl.style.display === 'none';
            if (wasHidden) {
              previewEl.style.transition = 'none';
            }
            previewEl.setAttribute(
              'data-preview-mode',
              isSelfCenterNoOp
                ? 'noop'
                : hit.kind === 'tear-off-float'
                  ? 'tearoff'
                  : 'dock'
            );
            previewEl.style.top = `${hit.previewRect.top}px`;
            previewEl.style.left = `${hit.previewRect.left}px`;
            previewEl.style.width = `${hit.previewRect.width}px`;
            previewEl.style.height = `${hit.previewRect.height}px`;
            previewEl.style.display = 'flex';
            if (wasHidden) {
              void previewEl.offsetWidth;
              previewEl.style.transition = '';
            }

            if (labelEl) {
              labelEl.style.display = 'inline-block';
              const pw = hit.previewRect.width;
              const ph = hit.previewRect.height;
              const dimText = `${pw} × ${ph} px`;
              if (hit.kind === 'tear-off-float') {
                labelEl.textContent = `TEAR-OFF FLOATING WINDOW (${dimText})`;
              } else if (isSelfCenterNoOp) {
                labelEl.textContent =
                  localeStrings?.hudHoldAltTearOff ||
                  `HOLD [ALT] OR DRAG OUTSIDE TO TEAR-OFF FLOAT`;
              } else if (hit.kind === 'edge-slot' && hit.edgeSlot) {
                labelEl.textContent = `EDGE DOCK · ${hit.edgeSlot.toUpperCase()} (${dimText})`;
              } else if (hit.kind === 'root-zone' && hit.zone) {
                labelEl.textContent = `ROOT SPLIT · FULL ${hit.zone.toUpperCase()} (${dimText})`;
              } else if (hit.kind === 'floating-group') {
                labelEl.textContent = `MERGE INTO FLOATING WINDOW (${dimText})`;
              } else if (hit.kind === 'group-zone' && hit.zone) {
                if (hit.zone === 'center') {
                  labelEl.textContent = isGroupDrag
                    ? `${localeStrings?.hudSwapGroups || 'SWAP GROUPS · 위치 맞바꾸기'} (${dimText})`
                    : `MERGE INTO TAB GROUP (${dimText})`;
                } else {
                  labelEl.textContent = isGroupDrag
                    ? `MOVE GROUP · SPLIT ${hit.zone.toUpperCase()} (${dimText})`
                    : `SPLIT ${hit.zone.toUpperCase()} (${dimText})`;
                }
              } else if (isGroupDrag && hit.kind === 'tab-bar') {
                labelEl.textContent = `${localeStrings?.hudSwapGroups || 'SWAP GROUPS · 위치 맞바꾸기'} (${dimText})`;
              }
            }
          }
        }

        const compassEl = compassClusterDomRef?.current;
        if (compassEl) {
          const targetG =
            hit.groupId &&
            groupRects[hit.groupId] &&
            !groupRects[hit.groupId].collapsed
              ? groupRects[hit.groupId]
              : null;
          const showCompass =
            hit.kind !== 'tear-off-float' &&
            targetG &&
            targetG.width >= 160 &&
            targetG.height >= 140 &&
            (hit.kind === 'group-zone' ||
              (isGroupDrag && hit.kind === 'tab-bar')) &&
            !(isGroupDrag && hit.groupId === sourceGroupId);

          if (showCompass && targetG) {
            compassEl.style.display = 'grid';
            compassEl.style.top = `${Math.round(targetG.top + targetG.height * 0.5)}px`;
            compassEl.style.left = `${Math.round(targetG.left + targetG.width * 0.5)}px`;
            compassEl.setAttribute(
              'data-active-zone',
              hit.kind === 'tab-bar' ? 'center' : hit.zone || 'center'
            );
          } else {
            compassEl.style.display = 'none';
            compassEl.setAttribute('data-active-zone', 'none');
          }
        }

        const rootCompassEl = compassRootDomRef?.current;
        if (rootCompassEl) {
          if (hit.kind === 'tear-off-float') {
            rootCompassEl.style.display = 'none';
            rootCompassEl.setAttribute('data-active-root-zone', 'none');
          } else {
            rootCompassEl.style.display = 'block';
            rootCompassEl.setAttribute(
              'data-active-root-zone',
              hit.kind === 'root-zone' && hit.zone ? hit.zone : 'none'
            );
          }
        }
      };

      const onPointerMove = (moveEvent: PointerEvent) => {
        lastClientX = moveEvent.clientX;
        lastClientY = moveEvent.clientY;
        isAltPressed = moveEvent.altKey;

        const dx = lastClientX - startX;
        const dy = lastClientY - startY;
        // Require a 6px pointer travel threshold before activating the drag session.
        if (!isDragging) {
          if (dx * dx + dy * dy < 36) return;
          isDragging = true;
          if (typeof document !== 'undefined') {
            document.body.setAttribute('data-reddokia-dragging', 'true');
          }
          setDraggingTabInfo({ viewId, sourceGroupId, isGroupDrag });
        }

        evaluateDragAtPointer(lastClientX, lastClientY, isAltPressed);
      };

      const hideDragOverlaysAndCleanup = () => {
        if (autoScrollRafId !== 0) {
          cancelAnimationFrame(autoScrollRafId);
          autoScrollRafId = 0;
        }
        if (typeof document !== 'undefined') {
          document.body.removeAttribute('data-reddokia-dragging');
        }
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancelOrBlur);
        window.removeEventListener('blur', onPointerCancelOrBlur);
        window.removeEventListener('keydown', onKeyChange);
        window.removeEventListener('keyup', onKeyChange);

        const previewEl = dropPreviewDomRef.current;
        if (previewEl) previewEl.style.display = 'none';
        const pinEl = tabInsertPinDomRef?.current;
        if (pinEl) pinEl.style.display = 'none';
        const compassEl = compassClusterDomRef?.current;
        if (compassEl) {
          compassEl.style.display = 'none';
          compassEl.setAttribute('data-active-zone', 'none');
        }
        const rootCompassEl = compassRootDomRef?.current;
        if (rootCompassEl) {
          rootCompassEl.style.display = 'none';
          rootCompassEl.setAttribute('data-active-root-zone', 'none');
        }
        const ghostEl = dragGhostDomRef.current;
        if (ghostEl) ghostEl.style.display = 'none';
      };

      const onPointerCancelOrBlur = () => {
        const wasDragging = isDragging;
        isDragging = false;
        hideDragOverlaysAndCleanup();
        if (wasDragging) {
          setDraggingTabInfo(null);
        }
      };

      const onKeyChange = (keyEvent: KeyboardEvent) => {
        if (!isDragging) return;

        if (keyEvent.key === 'Escape' && keyEvent.type === 'keydown') {
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          isDragging = false;
          hideDragOverlaysAndCleanup();
          setDraggingTabInfo(null);
          return;
        }
        if (keyEvent.key === 'Alt' && keyEvent.altKey !== isAltPressed) {
          isAltPressed = keyEvent.altKey;
          evaluateDragAtPointer(lastClientX, lastClientY, isAltPressed);
        }
      };

      const onPointerUp = () => {
        hideDragOverlaysAndCleanup();

        if (!isDragging) return;
        setDraggingTabInfo(null);

        const hit = hitTargetBufferRef.current;

        if (isGroupDrag) {
          if (hit.kind === 'tear-off-float') {
            if (floatGroup) {
              floatGroup(sourceGroupId, {
                top: hit.previewRect.top,
                left: hit.previewRect.left,
                width: hit.previewRect.width,
                height: hit.previewRect.height
              });
            }
            return;
          }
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
              `[${zone.toUpperCase()}] ${
                localeStrings?.toastGroupMovedRootEdge ||
                '그룹 전체가 최외곽 영역으로 이동되었습니다.'
              }`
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
                ? localeStrings?.toastGroupSwapped ||
                    '두 그룹의 위치가 맞바뀌었습니다 (Swapped).'
                : `[${zone.toUpperCase()}] ${
                    localeStrings?.toastGroupMovedSplit ||
                    '그룹 전체가 분할 영역으로 이동되었습니다.'
                  }`
            );
          }
          return;
        }

        if (hit.kind === 'tear-off-float') {
          floatView(viewId, {
            top: hit.previewRect.top,
            left: hit.previewRect.left,
            width: hit.previewRect.width,
            height: hit.previewRect.height
          });
          return;
        }

        if (hit.kind === 'edge-slot' && hit.edgeSlot) {
          dockViewToEdge(viewId, hit.edgeSlot);
          showToast(
            `'${views[viewId]?.title || viewId}' [${hit.edgeSlot}] — ${
              localeStrings?.toastTabDockedEdge ||
              '탭이 사이드 슬롯에 도킹되었습니다.'
            }`
          );
        } else if (
          hit.kind === 'root-zone' &&
          hit.zone &&
          hit.zone !== 'center'
        ) {
          dockViewToRootEdge(viewId, hit.zone);
          showToast(
            `'${views[viewId]?.title || viewId}' [${hit.zone.toUpperCase()}] — ${
              localeStrings?.toastTabDockedRootEdge ||
              '탭이 최외곽 분할 영역에 도킹되었습니다.'
            }`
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
            const mergedFloating = normalizeFloatingZOrders(
              cleaned.map(fg => {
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
              }),
              targetFloatingId
            );
            return {
              ...prev,
              activeGroupId: targetFloatingId,
              maximizedGroupId: null,
              rootGrid: nextRoot,
              floatingGroups: mergedFloating
            };
          });
          showToast(
            `'${views[viewId]?.title || viewId}' — ${
              localeStrings?.toastTabMergedFloating ||
              '탭이 플로팅 창에 병합되었습니다.'
            }`
          );
        } else if (
          hit.kind === 'tab-bar' &&
          hit.groupId &&
          hit.tabInsertIndex !== null
        ) {
          const targetGroupId = hit.groupId;
          const targetIndex = hit.tabInsertIndex;
          setLayoutState(prev => {
            const isTargetFloating = Boolean(
              prev.floatingGroups?.some(fg => fg.id === targetGroupId)
            );
            if (isTargetFloating && prev.floatingGroups) {
              const nextRoot = closeViewByIdInTree(
                prev.rootGrid,
                viewId,
                fallbackTreeFactory
              );
              let maxZ = 0;
              for (let i = 0; i < prev.floatingGroups.length; i++) {
                if (prev.floatingGroups[i].zOrder > maxZ) {
                  maxZ = prev.floatingGroups[i].zOrder;
                }
              }
              const nextFloating: RedDokiaFloatingGroup[] = [];
              for (let i = 0; i < prev.floatingGroups.length; i++) {
                const fg = prev.floatingGroups[i];
                if (fg.id !== targetGroupId) {
                  if (!fg.views.includes(viewId)) {
                    nextFloating.push(fg);
                  } else {
                    const filtered = fg.views.filter(v => v !== viewId);
                    if (filtered.length > 0) {
                      nextFloating.push({
                        ...fg,
                        views: filtered,
                        activeViewId:
                          fg.activeViewId === viewId
                            ? filtered[0]
                            : fg.activeViewId
                      });
                    }
                  }
                  continue;
                }

                const existingIdx = fg.views.indexOf(viewId);
                const copy = fg.views.filter(v => v !== viewId);
                let adjustedIdx = targetIndex;
                if (existingIdx !== -1 && existingIdx < targetIndex) {
                  adjustedIdx = Math.max(0, targetIndex - 1);
                }

                let minIdx = 0;
                let maxIdx = copy.length;
                if (pinnedViewIds) {
                  let pinnedCount = 0;
                  for (let j = 0; j < copy.length; j++) {
                    if (pinnedViewIds.has(copy[j])) {
                      pinnedCount += 1;
                    }
                  }
                  if (pinnedViewIds.has(viewId)) {
                    maxIdx = pinnedCount;
                  } else {
                    minIdx = pinnedCount;
                  }
                }
                const clampedIdx = Math.max(
                  minIdx,
                  Math.min(maxIdx, adjustedIdx)
                );
                copy.splice(clampedIdx, 0, viewId);
                nextFloating.push({
                  ...fg,
                  views: copy,
                  activeViewId: viewId,
                  zOrder: maxZ + 1
                });
              }

              const normalizedFloating = normalizeFloatingZOrders(
                nextFloating,
                targetGroupId
              );
              return {
                ...prev,
                activeGroupId: targetGroupId,
                maximizedGroupId: null,
                rootGrid: nextRoot,
                floatingGroups: normalizedFloating
              };
            }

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
      window.addEventListener('pointercancel', onPointerCancelOrBlur);
      window.addEventListener('blur', onPointerCancelOrBlur);
      window.addEventListener('keydown', onKeyChange);
      window.addEventListener('keyup', onKeyChange);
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
      tabInsertPinDomRef,
      compassClusterDomRef,
      compassRootDomRef,
      dragGhostDomRef,
      setDraggingTabInfo,
      setLayoutState,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      dockViewToEdge,
      dockViewToRootEdge,
      dockViewToTarget,
      floatView,
      floatGroup,
      showToast,
      localeStrings
    ]
  );

  const handleTabPointerDown = useCallback(
    (
      e: React.PointerEvent<HTMLDivElement>,
      viewId: string,
      sourceGroupId: string
    ) => {
      const targetEl = e.target as HTMLElement;
      if (targetEl.closest('input')) return;
      if (e.button === 1) {
        if (
          !groupRects[sourceGroupId]?.node.locked &&
          views[viewId]?.closable !== false &&
          !views[viewId]?.pinned
        ) {
          e.preventDefault();
          e.stopPropagation();
          closeViewById(viewId);
        }
        return;
      }
      if (e.button !== 0) return;
      if (targetEl.closest('button')) return;
      if (groupRects[sourceGroupId]?.node.locked) return;
      startDockDragSession(e, viewId, sourceGroupId, false);
    },
    [groupRects, views, closeViewById, startDockDragSession]
  );

  return {
    startDockDragSession,
    handleTabPointerDown
  };
}
