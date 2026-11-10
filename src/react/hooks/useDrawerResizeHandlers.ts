import React, { useCallback } from 'react';
import type {
  GroupGeometry,
  LayoutNode,
  RedDokiaLayoutState,
  RedDokiaViewSpec
} from '../../core/types';
import { TAB_HEADER_HEIGHT } from '../../core/geometrySolver';
import {
  cloneLayoutTree,
  getEffectiveMaxSize,
  getEffectiveMinSize
} from '../../core/treeOps';

/**
 * Parameters for the {@link useDrawerResizeHandlers} hook.
 * @ko {@link useDrawerResizeHandlers} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseDrawerResizeHandlersParams {
  containerSize: { width: number; height: number };
  /**
   * Pixel gap between panel islands used to compute drawer inset offsets.
   * @ko 드로어 여백(inset) 오프셋 계산에 사용되는 패널 아일랜드 간 픽셀 간격입니다.
   */
  islandGap: number;
  views: Record<string, RedDokiaViewSpec>;
  groupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  viewDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  emitSingleViewResize: (
    viewId: string,
    groupId: string,
    top: number,
    left: number,
    width: number,
    height: number
  ) => void;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
}

/**
 * Provides pointer resize handlers for slide-over edge drawer panels.
 * @ko 슬라이드 오버(Slide-Over) 외곽 드로어 패널의 포인터 리사이즈 핸들러를 제공하는 훅입니다.
 *
 * @remarks
 * Mutates drawer frame and active view host styles directly inside `requestAnimationFrame` while dragging, then persists the final pixel size to the layout tree on pointer release.
 * @ko @remarks
 * 드래그 중에는 `requestAnimationFrame` 내에서 드로어 프레임과 활성 뷰 호스트의 DOM 스타일을 직접 갱신하고, 포인터를 놓을 때 최종 픽셀 크기를 레이아웃 트리에 반영합니다.
 *
 * @param params - Viewport dimensions, DOM refs, and state update callbacks.
 * @ko @param params - 컨테이너 크기, DOM ref 맵 및 레이아웃 상태 갱신 콜백 객체입니다.
 * @returns An object containing the pointer-down handler for drawer resize grips.
 * @ko @returns 드로어 리사이즈 그립에 바인딩할 포인터 다운 핸들러 객체를 반환합니다.
 */
export function useDrawerResizeHandlers({
  containerSize,
  islandGap,
  views,
  groupDomRefs,
  viewDomRefs,
  emitSingleViewResize,
  setLayoutState
}: UseDrawerResizeHandlersParams) {
  const handleDrawerResizePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, drawerRect: GroupGeometry) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const slot = drawerRect.node.edgeSlot;
      if (!slot) return;
      if (typeof document !== 'undefined') {
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }
      const startX = e.clientX;
      const startY = e.clientY;
      const startW = drawerRect.width;
      const startH = drawerRect.height;
      const startLeft = drawerRect.left;
      const startTop = drawerRect.top;
      const gapInset =
        islandGap > 0 ? Math.max(1, Math.round(islandGap * 0.5)) : 0;
      const borderOffset = gapInset > 0 ? 1 : 0;
      const groupId = drawerRect.node.id;
      const activeViewId = drawerRect.node.activeViewId;

      const isBottom = slot === 'bottom';
      const axis = isBottom ? 'vertical' : 'horizontal';
      const nodeMin = getEffectiveMinSize(drawerRect.node, axis, views);
      const nodeMax = getEffectiveMaxSize(drawerRect.node, axis, views);

      let committedSize = isBottom
        ? startH + gapInset * 2
        : startW + gapInset * 2;
      let rafId = 0;

      const onPointerMove = (moveEvent: PointerEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        let nextTop = startTop;
        let nextLeft = startLeft;
        let nextW = startW;
        let nextH = startH;

        if (slot === 'left-top' || slot === 'left-bottom') {
          const minW = Math.max(180, nodeMin) - gapInset * 2;
          const maxW = Math.max(
            minW,
            Math.min(
              nodeMax - gapInset * 2,
              containerSize.width - 80 - gapInset * 2
            )
          );
          nextW = Math.max(minW, Math.min(maxW, Math.round(startW + dx)));
          committedSize = nextW + gapInset * 2;
        } else if (slot === 'right-top' || slot === 'right-bottom') {
          const minW = Math.max(180, nodeMin) - gapInset * 2;
          const maxW = Math.max(
            minW,
            Math.min(
              nodeMax - gapInset * 2,
              containerSize.width - 80 - gapInset * 2
            )
          );
          nextW = Math.max(minW, Math.min(maxW, Math.round(startW - dx)));
          nextLeft = containerSize.width - nextW - gapInset;
          committedSize = nextW + gapInset * 2;
        } else if (slot === 'bottom') {
          const minH = Math.max(140, nodeMin) - gapInset * 2;
          const maxH = Math.max(
            minH,
            Math.min(
              nodeMax - gapInset * 2,
              containerSize.height - 80 - gapInset * 2
            )
          );
          nextH = Math.max(minH, Math.min(maxH, Math.round(startH - dy)));
          nextTop = containerSize.height - nextH - gapInset;
          committedSize = nextH + gapInset * 2;
        }

        // Coalesce direct-DOM geometry updates to one paint per animation frame.
        if (rafId !== 0) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const groupEl = groupDomRefs.current[groupId];
          if (groupEl) {
            groupEl.style.top = `${nextTop}px`;
            groupEl.style.left = `${nextLeft}px`;
            groupEl.style.width = `${nextW}px`;
            groupEl.style.height = `${nextH}px`;
          }
          if (activeViewId) {
            const viewEl = viewDomRefs.current[activeViewId];
            const headerH =
              drawerRect.node.showHeader === false ? 0 : TAB_HEADER_HEIGHT;
            const vTop = nextTop + headerH + (headerH === 0 ? borderOffset : 0);
            const vLeft = nextLeft + borderOffset;
            const vW = Math.max(0, nextW - borderOffset * 2);
            const vH = Math.max(
              0,
              nextH - headerH - borderOffset * (headerH === 0 ? 2 : 1)
            );
            if (viewEl) {
              viewEl.style.top = `${vTop}px`;
              viewEl.style.left = `${vLeft}px`;
              viewEl.style.width = `${vW}px`;
              viewEl.style.height = `${vH}px`;
            }
            emitSingleViewResize(activeViewId, groupId, vTop, vLeft, vW, vH);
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

        setLayoutState(prev => {
          const clone = cloneLayoutTree(prev.rootGrid);
          function updateDrawerSize(node: LayoutNode) {
            if (node.type === 'group') {
              if (
                node.id === groupId ||
                (slot !== 'bottom' &&
                  node.edgeSlot &&
                  node.edgeSlot.startsWith(
                    slot.startsWith('left') ? 'left' : 'right'
                  ) &&
                  prev.edgeDrawerSlots?.[node.edgeSlot])
              ) {
                node.size = committedSize;
                node.cachedSize = committedSize;
              }
            } else {
              for (let i = 0; i < node.children.length; i++) {
                updateDrawerSize(node.children[i]);
              }
            }
          }
          updateDrawerSize(clone);
          return {
            ...prev,
            rootGrid: clone
          };
        });
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      window.addEventListener('blur', onPointerUp);
    },
    [
      islandGap,
      containerSize,
      views,
      groupDomRefs,
      viewDomRefs,
      emitSingleViewResize,
      setLayoutState
    ]
  );

  return {
    handleDrawerResizePointerDown
  };
}
