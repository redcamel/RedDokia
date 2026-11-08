import React, { useCallback } from 'react';
import type {
  GroupGeometry,
  LayoutNode,
  RedDokiaLayoutState,
  RedDokiaViewSpec
} from '../types';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';
import {
  cloneLayoutTree,
  getEffectiveMaxSize,
  getEffectiveMinSize
} from '../core/treeOps';

export interface UseDrawerResizeHandlersParams {
  containerSize: { width: number; height: number };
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
 * SPEC 37, SPEC 42, SPEC 44:
 * Slide-Over Edge Drawer 120fps Direct-DOM 리사이즈 및 패널별 픽셀 제약(minWidth/maxWidth/minHeight/maxHeight) 클램핑 훅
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
