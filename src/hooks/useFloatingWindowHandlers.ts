import React, { useCallback } from 'react';
import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaViewSpec
} from '../types';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';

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

const _sharedSnapPoint = { left: 0, top: 0 };

/**
 * SPEC 47: Zero-Allocation 정적 버퍼 기반 플로팅 윈도우 마그네틱 에지/상호 스냅 연산기
 * - 스테이지 4면 외곽 및 다른 플로팅 창들의 경계선에 임계값(기본 10px) 이내 접근 시 자석 스냅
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

  // 1. 스테이지 4면 경계 스냅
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

  // 2. 타 플로팅 창과의 상호 경계/정렬 스냅
  if (floatingGroups) {
    for (let i = 0; i < floatingGroups.length; i++) {
      const other = floatingGroups[i];
      if (other.id === selfId || other.maximized) continue;
      const otherH = other.collapsed ? TAB_HEADER_HEIGHT : other.height;
      const otherRight = other.left + other.width;
      const otherBottom = other.top + otherH;

      // X축 후보: 좌↔우 맞닿음, 우↔좌 맞닿음, 좌↔좌 정렬, 우↔우 정렬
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

      // Y축 후보: 상↔하 맞닿음, 하↔상 맞닿음, 상↔상 정렬, 하↔하 정렬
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
 * SPEC 57: 플로팅 윈도우들의 zOrder를 항상 1..N 범위로 정규화하여
 * 오버레이(드롭 프리뷰, 도킹 나침반, 컨텍스트 메뉴, 모달)의 z-index 침범을 원천 차단합니다.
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
 * SPEC 10, SPEC 14, SPEC 19, SPEC 47, SPEC 56, SPEC 57: 플로팅 창 포커스 승격, 마그네틱 스냅 이동 및 8방향 리사이즈 Direct-DOM 컨트롤러 훅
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
