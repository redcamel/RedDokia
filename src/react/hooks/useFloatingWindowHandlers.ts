import React, { useCallback } from 'react';
import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaViewSpec
} from '../../core/types';
import { TAB_HEADER_HEIGHT } from '../../core/geometrySolver';

/**
 * Parameters for the {@link useFloatingWindowHandlers} hook.
 * @ko {@link useFloatingWindowHandlers} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseFloatingWindowHandlersParams {
  containerSize: { width: number; height: number };
  views: Record<string, RedDokiaViewSpec>;
  floatingGroups?: RedDokiaFloatingGroup[];
  floatingGroupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  viewDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
  emitSingleViewResize: (
    viewId: string,
    groupId: string,
    top: number,
    left: number,
    width: number,
    height: number
  ) => void;
}

// Reused static output point to avoid per-frame object allocation during drag snapping.
const _sharedSnapPoint = { left: 0, top: 0 };

/**
 * Computes magnetic edge-snapped coordinates for a dragged floating window against container bounds and sibling floating windows.
 * @ko 드래그 중인 플로팅 창의 좌표를 컨테이너 외곽 경계 및 인접 플로팅 창 모서리에 자석처럼 스냅하여 계산합니다.
 *
 * @remarks
 * Returns a shared static coordinate object to prevent heap allocations on high-frequency pointer-move events; callers should read `left` and `top` immediately.
 * @ko @remarks
 * 고빈도 포인터 이동 이벤트 중 힙 할당을 방지하기 위해 정적 공유 좌표 객체를 반환하므로, 호출부에서는 반환 즉시 `left`와 `top` 값을 읽어야 합니다.
 *
 * @param rawLeft - Unsnapped left offset in pixels.
 * @ko @param rawLeft - 스냅 전 원본 좌측 오프셋(px)입니다.
 * @param rawTop - Unsnapped top offset in pixels.
 * @ko @param rawTop - 스냅 전 원본 상단 오프셋(px)입니다.
 * @param width - Width of the dragged floating window in pixels.
 * @ko @param width - 드래그 중인 플로팅 창의 너비(px)입니다.
 * @param height - Effective height of the dragged floating window in pixels.
 * @ko @param height - 드래그 중인 플로팅 창의 유효 높이(px)입니다.
 * @param containerWidth - Width of the host workbench container in pixels.
 * @ko @param containerWidth - 호스트 워크벤치 컨테이너의 너비(px)입니다.
 * @param containerHeight - Height of the host workbench container in pixels.
 * @ko @param containerHeight - 호스트 워크벤치 컨테이너의 높이(px)입니다.
 * @param floatingGroups - Active floating window list used to test sibling edge alignment.
 * @ko @param floatingGroups - 형제 창 모서리 정렬 검사에 사용할 플로팅 그룹 목록입니다.
 * @param selfId - Identifier of the dragged floating window to exclude from self-snapping.
 * @ko @param selfId - 자기 자신과의 스냅을 제외하기 위한 현재 플로팅 창 ID입니다.
 * @param snapThreshold - Maximum snap attraction distance in pixels (defaults to `10`).
 * @ko @param snapThreshold - 자석 스냅이 작동하는 최대 거리(px, 기본값 `10`)입니다.
 * @returns Clamped and snapped `{ left, top }` coordinates.
 * @ko @returns 컨테이너 경계 제한 및 스냅이 적용된 `{ left, top }` 좌표를 반환합니다.
 */
export function computeMagneticFloatingSnap(
  rawLeft: number,
  rawTop: number,
  width: number,
  height: number,
  containerWidth: number,
  containerHeight: number,
  floatingGroups: readonly RedDokiaFloatingGroup[] | undefined,
  selfId: string,
  snapThreshold: number = 10
): { left: number; top: number } {
  let snappedLeft = rawLeft;
  let snappedTop = rawTop;
  let bestDx = snapThreshold + 1;
  let bestDy = snapThreshold + 1;

  const distLeftEdge = Math.abs(rawLeft);
  if (distLeftEdge <= snapThreshold && distLeftEdge < bestDx) {
    bestDx = distLeftEdge;
    snappedLeft = 0;
  }
  const distRightEdge = Math.abs(rawLeft + width - containerWidth);
  if (distRightEdge <= snapThreshold && distRightEdge < bestDx) {
    bestDx = distRightEdge;
    snappedLeft = containerWidth - width;
  }
  const distTopEdge = Math.abs(rawTop);
  if (distTopEdge <= snapThreshold && distTopEdge < bestDy) {
    bestDy = distTopEdge;
    snappedTop = 0;
  }
  const distBottomEdge = Math.abs(rawTop + height - containerHeight);
  if (distBottomEdge <= snapThreshold && distBottomEdge < bestDy) {
    bestDy = distBottomEdge;
    snappedTop = containerHeight - height;
  }

  if (floatingGroups) {
    for (let i = 0; i < floatingGroups.length; i++) {
      const other = floatingGroups[i];
      if (other.id === selfId || other.maximized) continue;
      const otherH = other.collapsed ? TAB_HEADER_HEIGHT : other.height;
      const otherRight = other.left + other.width;
      const otherBottom = other.top + otherH;

      const dLtoR = Math.abs(rawLeft - otherRight);
      if (dLtoR <= snapThreshold && dLtoR < bestDx) {
        bestDx = dLtoR;
        snappedLeft = otherRight;
      }
      const dRtoL = Math.abs(rawLeft + width - other.left);
      if (dRtoL <= snapThreshold && dRtoL < bestDx) {
        bestDx = dRtoL;
        snappedLeft = other.left - width;
      }
      const dLtoL = Math.abs(rawLeft - other.left);
      if (dLtoL <= snapThreshold && dLtoL < bestDx) {
        bestDx = dLtoL;
        snappedLeft = other.left;
      }
      const dRtoR = Math.abs(rawLeft + width - otherRight);
      if (dRtoR <= snapThreshold && dRtoR < bestDx) {
        bestDx = dRtoR;
        snappedLeft = otherRight - width;
      }

      const dTtoB = Math.abs(rawTop - otherBottom);
      if (dTtoB <= snapThreshold && dTtoB < bestDy) {
        bestDy = dTtoB;
        snappedTop = otherBottom;
      }
      const dBtoT = Math.abs(rawTop + height - other.top);
      if (dBtoT <= snapThreshold && dBtoT < bestDy) {
        bestDy = dBtoT;
        snappedTop = other.top - height;
      }
      const dTtoT = Math.abs(rawTop - other.top);
      if (dTtoT <= snapThreshold && dTtoT < bestDy) {
        bestDy = dTtoT;
        snappedTop = other.top;
      }
      const dBtoB = Math.abs(rawTop + height - otherBottom);
      if (dBtoB <= snapThreshold && dBtoB < bestDy) {
        bestDy = dBtoB;
        snappedTop = otherBottom - height;
      }
    }
  }

  _sharedSnapPoint.left = Math.max(
    0,
    Math.min(containerWidth - 120, snappedLeft)
  );
  _sharedSnapPoint.top = Math.max(
    0,
    Math.min(containerHeight - TAB_HEADER_HEIGHT, snappedTop)
  );
  return _sharedSnapPoint;
}

/**
 * Compacts floating window `zOrder` values into contiguous `1..N` ranks and optionally promotes a target window to the front.
 * @ko 플로팅 창들의 `zOrder` 값을 연속된 `1..N` 순위로 정규화하며, 지정된 창이 있으면 최상단으로 승격합니다.
 *
 * @param floatingGroups - Current list of floating window groups.
 * @ko @param floatingGroups - 정규화할 플로팅 창 그룹 배열입니다.
 * @param topFloatingId - Optional floating group ID to promote to the highest `zOrder`.
 * @ko @param topFloatingId - 최상단 `zOrder`로 승격할 선택적 플로팅 그룹 ID입니다.
 * @returns Normalized floating group array, or the original reference when all `zOrder` ranks are already contiguous.
 * @ko @returns 정규화된 플로팅 그룹 배열을 반환하며, 순위 변경이 없으면 원본 배열 참조를 그대로 반환합니다.
 */
export function normalizeFloatingZOrders(
  floatingGroups: readonly RedDokiaFloatingGroup[] | undefined,
  topFloatingId?: string
): RedDokiaFloatingGroup[] | undefined {
  if (!floatingGroups || floatingGroups.length === 0) return undefined;
  const len = floatingGroups.length;
  const indices: number[] = new Array(len);
  for (let i = 0; i < len; i++) {
    indices[i] = i;
  }
  indices.sort((a, b) => {
    const fgA = floatingGroups[a];
    const fgB = floatingGroups[b];
    const isTopA = topFloatingId && fgA.id === topFloatingId ? 1 : 0;
    const isTopB = topFloatingId && fgB.id === topFloatingId ? 1 : 0;
    if (isTopA !== isTopB) return isTopA - isTopB;
    const zDiff = (fgA.zOrder || 0) - (fgB.zOrder || 0);
    return zDiff !== 0 ? zDiff : a - b;
  });

  const targetZByIndex: number[] = new Array(len);
  let anyChanged = false;
  for (let rank = 0; rank < len; rank++) {
    const idx = indices[rank];
    const nextZ = rank + 1;
    targetZByIndex[idx] = nextZ;
    if (floatingGroups[idx].zOrder !== nextZ) {
      anyChanged = true;
    }
  }

  if (!anyChanged) {
    return floatingGroups as RedDokiaFloatingGroup[];
  }

  return floatingGroups.map((fg, idx) =>
    fg.zOrder === targetZByIndex[idx]
      ? fg
      : { ...fg, zOrder: targetZByIndex[idx] }
  );
}

/**
 * Provides focus promotion, magnetic drag-move, and 8-direction resize handlers for in-canvas floating windows.
 * @ko 인캔버스 플로팅 창의 포커스 최상단 승격, 자석 스냅 이동 및 8방향 리사이즈 포인터 핸들러를 제공하는 훅입니다.
 *
 * @remarks
 * Updates floating frame and active view DOM styles directly inside `requestAnimationFrame` during drag/resize interactions and commits final bounds to React state on pointer release.
 * @ko @remarks
 * 이동 및 리사이즈 중에는 `requestAnimationFrame`을 통해 프레임과 활성 뷰의 DOM 스타일만 직접 갱신하고, 포인터 해제 시 최종 좌표를 React 상태에 커밋합니다.
 *
 * @param params - Container bounds, floating group state, DOM refs, and resize emitters.
 * @ko @param params - 컨테이너 크기, 플로팅 그룹 목록, DOM ref 맵 및 뷰 리사이즈 알림 콜백 객체입니다.
 * @returns Focus promotion, header drag-move, and edge/corner resize pointer handlers.
 * @ko @returns 포커스 승격, 헤더 드래그 이동 및 모서리·변 리사이즈 핸들러 객체들을 반환합니다.
 */
export function useFloatingWindowHandlers({
  containerSize,
  views,
  floatingGroups,
  floatingGroupDomRefs,
  viewDomRefs,
  setLayoutState,
  emitSingleViewResize
}: UseFloatingWindowHandlersParams) {
  const promoteFloatingWindowFocus = useCallback(
    (floatingId: string) => {
      setLayoutState(prev => {
        if (!prev.floatingGroups || prev.floatingGroups.length === 0) {
          return prev;
        }
        const normalized = normalizeFloatingZOrders(
          prev.floatingGroups,
          floatingId
        );
        if (
          normalized === prev.floatingGroups &&
          prev.activeGroupId === floatingId
        ) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: floatingId,
          floatingGroups: normalized
        };
      });
    },
    [setLayoutState]
  );

  const handleFloatingWindowMoveDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, fg: RedDokiaFloatingGroup) => {
      if (e.button !== 0) return;
      const targetEl = e.target as HTMLElement;
      if (
        targetEl.closest('button') ||
        targetEl.closest('[data-reddokia-tab="true"]')
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();

      promoteFloatingWindowFocus(fg.id);
      if (fg.maximized) return;

      if (typeof document !== 'undefined') {
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }

      const startX = e.clientX;
      const startY = e.clientY;
      const initTop = fg.top;
      const initLeft = fg.left;
      const fgHeight = fg.collapsed ? TAB_HEADER_HEIGHT : fg.height;
      let nextTop = initTop;
      let nextLeft = initLeft;
      let rafId = 0;

      const frameEl = floatingGroupDomRefs.current[fg.id];
      const activeViewEl =
        !fg.collapsed && fg.activeViewId
          ? viewDomRefs.current[fg.activeViewId]
          : null;

      const onPointerMove = (moveEvent: PointerEvent) => {
        const rawTop = Math.max(
          0,
          Math.min(
            containerSize.height - TAB_HEADER_HEIGHT,
            initTop + (moveEvent.clientY - startY)
          )
        );
        const rawLeft = Math.max(
          0,
          Math.min(
            containerSize.width - 120,
            initLeft + (moveEvent.clientX - startX)
          )
        );
        // Hold Alt during drag to temporarily bypass magnetic edge snapping.
        if (!moveEvent.altKey) {
          const snapped = computeMagneticFloatingSnap(
            rawLeft,
            rawTop,
            fg.width,
            fgHeight,
            containerSize.width,
            containerSize.height,
            floatingGroups,
            fg.id,
            10
          );
          nextLeft = snapped.left;
          nextTop = snapped.top;
        } else {
          nextLeft = rawLeft;
          nextTop = rawTop;
        }
        if (rafId !== 0) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (frameEl) {
            frameEl.style.top = `${nextTop}px`;
            frameEl.style.left = `${nextLeft}px`;
          }
          if (activeViewEl) {
            activeViewEl.style.top = `${nextTop + TAB_HEADER_HEIGHT}px`;
            activeViewEl.style.left = `${nextLeft + 1}px`;
          }
        });
      };

      const onPointerUp = () => {
        if (rafId !== 0) cancelAnimationFrame(rafId);
        if (typeof document !== 'undefined') {
          document.body.removeAttribute('data-reddokia-dragging');
        }
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('blur', onPointerUp);
        setLayoutState(prev => ({
          ...prev,
          floatingGroups: prev.floatingGroups?.map(item =>
            item.id === fg.id ? { ...item, top: nextTop, left: nextLeft } : item
          )
        }));
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      window.addEventListener('blur', onPointerUp);
    },
    [
      containerSize,
      floatingGroups,
      floatingGroupDomRefs,
      viewDomRefs,
      promoteFloatingWindowFocus,
      setLayoutState
    ]
  );

  const handleFloatingWindowResizeDown = useCallback(
    (
      e: React.PointerEvent<HTMLDivElement>,
      fg: RedDokiaFloatingGroup,
      direction: FloatingResizeDirection = 'se'
    ) => {
      if (e.button !== 0 || fg.maximized || fg.collapsed) return;
      e.preventDefault();
      e.stopPropagation();

      promoteFloatingWindowFocus(fg.id);
      if (typeof document !== 'undefined') {
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }

      const startX = e.clientX;
      const startY = e.clientY;
      const initTop = fg.top;
      const initLeft = fg.left;
      const initW = fg.width;
      const initH = fg.height;
      const activeSpec = fg.activeViewId ? views[fg.activeViewId] : undefined;
      const minW = Math.max(240, activeSpec?.minWidth || 240);
      const maxW = Math.max(minW, activeSpec?.maxWidth || 16384);
      const minH = Math.max(160, activeSpec?.minHeight || 160);
      const maxH = Math.max(minH, activeSpec?.maxHeight || 16384);

      let nextTop = initTop;
      let nextLeft = initLeft;
      let nextW = initW;
      let nextH = initH;
      let rafId = 0;

      const frameEl = floatingGroupDomRefs.current[fg.id];
      const activeViewId = fg.activeViewId;
      const activeViewEl = activeViewId
        ? viewDomRefs.current[activeViewId]
        : null;

      const hasN = direction === 'n' || direction === 'nw' || direction === 'ne';
      const hasS = direction === 's' || direction === 'sw' || direction === 'se';
      const hasW = direction === 'w' || direction === 'nw' || direction === 'sw';
      const hasE = direction === 'e' || direction === 'ne' || direction === 'se';

      const onPointerMove = (moveEvent: PointerEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        if (hasE) {
          nextW = Math.max(
            minW,
            Math.min(maxW, Math.min(containerSize.width - initLeft, initW + dx))
          );
        } else if (hasW) {
          const maxWestShift = initW - minW;
          const minWestShift = Math.max(-initLeft, initW - maxW);
          const clampedDx = Math.max(minWestShift, Math.min(maxWestShift, dx));
          nextLeft = initLeft + clampedDx;
          nextW = initW - clampedDx;
        }

        if (hasS) {
          nextH = Math.max(
            minH,
            Math.min(maxH, Math.min(containerSize.height - initTop, initH + dy))
          );
        } else if (hasN) {
          const maxNorthShift = initH - minH;
          const minNorthShift = Math.max(-initTop, initH - maxH);
          const clampedDy = Math.max(minNorthShift, Math.min(maxNorthShift, dy));
          nextTop = initTop + clampedDy;
          nextH = initH - clampedDy;
        }

        if (rafId !== 0) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (frameEl) {
            frameEl.style.top = `${nextTop}px`;
            frameEl.style.left = `${nextLeft}px`;
            frameEl.style.width = `${nextW}px`;
            frameEl.style.height = `${nextH}px`;
          }
          const vTop = nextTop + TAB_HEADER_HEIGHT;
          const vLeft = nextLeft + 1;
          const vW = Math.max(0, nextW - 2);
          const vH = Math.max(0, nextH - TAB_HEADER_HEIGHT - 1);
          if (activeViewEl) {
            activeViewEl.style.top = `${vTop}px`;
            activeViewEl.style.left = `${vLeft}px`;
            activeViewEl.style.width = `${vW}px`;
            activeViewEl.style.height = `${vH}px`;
          }
          if (activeViewId) {
            emitSingleViewResize(activeViewId, fg.id, vTop, vLeft, vW, vH);
          }
        });
      };

      const onPointerUp = () => {
        if (rafId !== 0) cancelAnimationFrame(rafId);
        if (typeof document !== 'undefined') {
          document.body.removeAttribute('data-reddokia-dragging');
        }
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('blur', onPointerUp);
        setLayoutState(prev => ({
          ...prev,
          floatingGroups: prev.floatingGroups?.map(item =>
            item.id === fg.id
              ? {
                  ...item,
                  top: nextTop,
                  left: nextLeft,
                  width: nextW,
                  height: nextH
                }
              : item
          )
        }));
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      window.addEventListener('blur', onPointerUp);
    },
    [
      containerSize,
      views,
      floatingGroupDomRefs,
      viewDomRefs,
      promoteFloatingWindowFocus,
      emitSingleViewResize,
      setLayoutState
    ]
  );

  return {
    promoteFloatingWindowFocus,
    handleFloatingWindowMoveDown,
    handleFloatingWindowResizeDown
  };
}
