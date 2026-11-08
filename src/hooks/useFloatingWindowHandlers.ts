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

/**
 * SPEC 10, SPEC 14, SPEC 19: 플로팅 창 포커스 승격, 헤더 드래그 이동 및 8방향 리사이즈 Direct-DOM 컨트롤러 훅
 */
export function useFloatingWindowHandlers({
  containerSize,
  views,
  floatingGroupDomRefs,
  viewDomRefs,
  setLayoutState,
  emitSingleViewResize
}: UseFloatingWindowHandlersParams) {
  const promoteFloatingWindowFocus = useCallback(
    (floatingId: string) => {
      setLayoutState(prev => {
        if (!prev.floatingGroups) return prev;
        let maxZ = 0;
        for (let i = 0; i < prev.floatingGroups.length; i++) {
          if (prev.floatingGroups[i].zOrder > maxZ) {
            maxZ = prev.floatingGroups[i].zOrder;
          }
        }
        const target = prev.floatingGroups.find(item => item.id === floatingId);
        if (
          target &&
          target.zOrder === maxZ &&
          prev.activeGroupId === floatingId
        ) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: floatingId,
          floatingGroups: prev.floatingGroups.map(item =>
            item.id === floatingId ? { ...item, zOrder: maxZ + 1 } : item
          )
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

      const startX = e.clientX;
      const startY = e.clientY;
      const initTop = fg.top;
      const initLeft = fg.left;
      let nextTop = initTop;
      let nextLeft = initLeft;
      let rafId = 0;

      const frameEl = floatingGroupDomRefs.current[fg.id];
      const activeViewEl = fg.activeViewId
        ? viewDomRefs.current[fg.activeViewId]
        : null;

      const onPointerMove = (moveEvent: PointerEvent) => {
        nextTop = Math.max(
          0,
          Math.min(
            containerSize.height - TAB_HEADER_HEIGHT,
            initTop + (moveEvent.clientY - startY)
          )
        );
        nextLeft = Math.max(
          0,
          Math.min(
            containerSize.width - 120,
            initLeft + (moveEvent.clientX - startX)
          )
        );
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
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        setLayoutState(prev => ({
          ...prev,
          floatingGroups: prev.floatingGroups?.map(item =>
            item.id === fg.id ? { ...item, top: nextTop, left: nextLeft } : item
          )
        }));
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    },
    [
      containerSize,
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
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      promoteFloatingWindowFocus(fg.id);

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
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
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
