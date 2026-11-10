import React, { useCallback, useRef } from 'react';
import type {
  Rect,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaViewSpec,
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
  SplitNode
} from '../../core/types';
import {
  createSolvedGeometryBuffer,
  solveLayoutGeometry
} from '../../core/geometrySolver';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../../core/sashResizeController';
import { cloneLayoutTree, normalizeTree } from '../../core/treeOps';

/**
 * Parameters for the {@link useSashResizeHandlers} hook.
 * @ko {@link useSashResizeHandlers} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseSashResizeHandlersParams {
  containerSize: { width: number; height: number };
  islandGap: number;
  nodeRects: Record<string, Rect>;
  views: Record<string, RedDokiaViewSpec>;
  /**
   * Mutable ref pointing to the normalized split tree currently rendered on screen.
   * @ko 현재 화면에 렌더링된 정규화 분할 트리를 가리키는 가변 ref입니다.
   */
  liveTreeRef: React.MutableRefObject<SplitNode>;
  liveStateRef: React.MutableRefObject<RedDokiaLayoutState>;
  groupDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  viewDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  sashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  cornerSashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  emitChangedViewResizes: (viewRects: SolvedGeometry['viewRects']) => void;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
  fallbackTreeFactory: () => SplitNode;
  equalizeSplit: (splitId: string) => void;
}

/**
 * Provides 1D sash, 2D corner intersection, and keyboard resize handlers for split layout dividers.
 * @ko 분할 레이아웃 구분선(1D Sash), 2D 교차점(Corner Sash) 및 키보드 리사이즈 핸들러를 제공하는 훅입니다.
 *
 * @remarks
 * Solves geometry into preallocated buffers and writes CSS coordinates directly to group, view, and sash DOM nodes inside `requestAnimationFrame` during pointer drags, avoiding React reconciliation until pointer release.
 * @ko @remarks
 * 드래그 중에는 사전 할당된 지오메트리 버퍼로 레이아웃을 계산한 뒤 `requestAnimationFrame` 내에서 그룹·뷰·구분선 DOM 노드의 스타일을 직접 갱신하여, 포인터를 놓기 전까지 React 리렌더링을 발생시키지 않습니다.
 *
 * @param params - Live layout refs, DOM element maps, and state commit callbacks.
 * @ko @param params - 실시간 트리 ref, DOM 엘리먼트 맵 및 상태 커밋 콜백 객체입니다.
 * @returns Pointer and keyboard event handlers for sashes and 2D corner intersections.
 * @ko @returns 일반 구분선 및 2D 교차점에 바인딩할 포인터·키보드 이벤트 핸들러들을 반환합니다.
 */
export function useSashResizeHandlers({
  containerSize,
  islandGap,
  nodeRects,
  views,
  liveTreeRef,
  liveStateRef,
  groupDomRefs,
  viewDomRefs,
  sashDomRefs,
  cornerSashDomRefs,
  emitChangedViewResizes,
  setLayoutState,
  fallbackTreeFactory,
  equalizeSplit
}: UseSashResizeHandlersParams) {
  const fastViewportRectRef = useRef<Rect>({
    top: 0,
    left: 0,
    width: 1080,
    height: 620
  });
  const fastGeometryBufferRef = useRef(createSolvedGeometryBuffer());

  // Solves layout into preallocated buffers and mutates DOM styles directly for 120fps sash dragging.
  const applyFastDomGeometry = useCallback(
    (workingTree: SplitNode, workingFloating?: RedDokiaFloatingGroup[]) => {
      const vp = fastViewportRectRef.current;
      vp.top = 0;
      vp.left = 0;
      vp.width = containerSize.width;
      vp.height = containerSize.height;

      const fastGeometry = solveLayoutGeometry(
        workingTree,
        vp,
        fastGeometryBufferRef.current,
        null,
        islandGap,
        workingFloating ?? liveStateRef.current.floatingGroups,
        liveStateRef.current.edgeDrawerSlots,
        views
      );

      const groupRects = fastGeometry.groupRects;
      const groupRefs = groupDomRefs.current;
      for (const gId in groupRects) {
        const el = groupRefs[gId];
        if (el) {
          const rect = groupRects[gId];
          el.style.top = `${rect.top}px`;
          el.style.left = `${rect.left}px`;
          el.style.width = `${rect.width}px`;
          el.style.height = `${rect.height}px`;
          el.style.display = rect.collapsed ? 'none' : 'flex';
        }
      }

      const viewRects = fastGeometry.viewRects;
      const viewRefs = viewDomRefs.current;
      for (const vId in viewRefs) {
        const el = viewRefs[vId];
        if (!el) continue;
        const vRect = viewRects[vId];
        if (vRect && vRect.visible) {
          el.style.top = `${vRect.top}px`;
          el.style.left = `${vRect.left}px`;
          el.style.width = `${vRect.width}px`;
          el.style.height = `${vRect.height}px`;
          el.style.zIndex = String(
            vRect.floating ? 31 + (vRect.zOrder || 1) * 3 : vRect.drawer ? 29 : 10
          );
          el.style.visibility = 'visible';
          el.style.pointerEvents = 'auto';
        } else {
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
        }
      }

      const fastSashes = fastGeometry.sashes;
      const sashRefs = sashDomRefs.current;
      for (let i = 0; i < fastSashes.length; i++) {
        const s = fastSashes[i];
        const sEl = sashRefs[s.id];
        if (sEl) {
          sEl.style.top = `${s.rect.top}px`;
          sEl.style.left = `${s.rect.left}px`;
          sEl.style.width = `${s.rect.width}px`;
          sEl.style.height = `${s.rect.height}px`;
        }
      }

      const fastCorners = fastGeometry.intersections;
      const cornerRefs = cornerSashDomRefs.current;
      for (let i = 0; i < fastCorners.length; i++) {
        const c = fastCorners[i];
        const cEl = cornerRefs[c.id];
        if (cEl) {
          cEl.style.top = `${c.rect.top}px`;
          cEl.style.left = `${c.rect.left}px`;
          cEl.style.width = `${c.rect.width}px`;
          cEl.style.height = `${c.rect.height}px`;
        }
      }

      emitChangedViewResizes(viewRects);
    },
    [
      containerSize,
      islandGap,
      liveStateRef,
      groupDomRefs,
      viewDomRefs,
      sashDomRefs,
      cornerSashDomRefs,
      emitChangedViewResizes
    ]
  );

  const handleSashPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, sash: SashGeometry) => {
      e.preventDefault();
      e.stopPropagation();
      const startX = e.clientX;
      const startY = e.clientY;
      const isHoriz = sash.orientation === 'horizontal';
      const workingTree = cloneLayoutTree(liveTreeRef.current);

      const session = prepareSashAxisSession(
        workingTree,
        sash,
        nodeRects,
        0,
        views,
        liveStateRef.current.edgeDrawerSlots
      );
      if (!session) return;

      if (typeof document !== 'undefined') {
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }

      let rafId = 0;
      const onPointerMove = (moveEvent: PointerEvent) => {
        const delta = isHoriz
          ? moveEvent.clientX - startX
          : moveEvent.clientY - startY;
        applySashAxisDelta(session, delta);
        if (rafId !== 0) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          applyFastDomGeometry(workingTree);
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
          rootGrid:
            (normalizeTree(workingTree, true, fallbackTreeFactory) as SplitNode) ||
            workingTree
        }));
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      window.addEventListener('blur', onPointerUp);
    },
    [liveTreeRef, nodeRects, applyFastDomGeometry, setLayoutState, fallbackTreeFactory]
  );

  const handleCornerSashPointerDown = useCallback(
    (
      e: React.PointerEvent<HTMLDivElement>,
      corner: SashIntersectionGeometry
    ) => {
      e.preventDefault();
      e.stopPropagation();
      const startX = e.clientX;
      const startY = e.clientY;
      const workingTree = cloneLayoutTree(liveTreeRef.current);

      const sessionX = prepareSashAxisSession(
        workingTree,
        corner.horizSash,
        nodeRects,
        0,
        views,
        liveStateRef.current.edgeDrawerSlots
      );
      const sessionY = prepareSashAxisSession(
        workingTree,
        corner.vertSash,
        nodeRects,
        1,
        views,
        liveStateRef.current.edgeDrawerSlots
      );
      if (!sessionX && !sessionY) return;

      if (typeof document !== 'undefined') {
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }

      let rafId = 0;
      const onPointerMove = (moveEvent: PointerEvent) => {
        if (sessionX) {
          applySashAxisDelta(sessionX, moveEvent.clientX - startX);
        }
        if (sessionY) {
          applySashAxisDelta(sessionY, moveEvent.clientY - startY);
        }
        if (rafId !== 0) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          applyFastDomGeometry(workingTree);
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
          rootGrid:
            (normalizeTree(workingTree, true, fallbackTreeFactory) as SplitNode) ||
            workingTree
        }));
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      window.addEventListener('blur', onPointerUp);
    },
    [liveTreeRef, nodeRects, applyFastDomGeometry, setLayoutState, fallbackTreeFactory]
  );

  const handleSashKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, sash: SashGeometry) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        equalizeSplit(sash.splitId);
        return;
      }

      const isHoriz = sash.orientation === 'horizontal';
      const step = e.shiftKey ? 40 : 10;
      let delta = 0;

      if (isHoriz) {
        if (e.key === 'ArrowRight') delta = step;
        else if (e.key === 'ArrowLeft') delta = -step;
      } else {
        if (e.key === 'ArrowDown') delta = step;
        else if (e.key === 'ArrowUp') delta = -step;
      }

      if (delta === 0) return;
      e.preventDefault();
      e.stopPropagation();

      const workingTree = cloneLayoutTree(liveTreeRef.current);
      const session = prepareSashAxisSession(
        workingTree,
        sash,
        nodeRects,
        0,
        views,
        liveStateRef.current.edgeDrawerSlots
      );
      if (!session) return;

      applySashAxisDelta(session, delta);
      setLayoutState(prev => ({
        ...prev,
        rootGrid:
          (normalizeTree(workingTree, true, fallbackTreeFactory) as SplitNode) ||
          workingTree
      }));
    },
    [equalizeSplit, liveTreeRef, nodeRects, setLayoutState, fallbackTreeFactory]
  );

  return {
    handleSashPointerDown,
    handleCornerSashPointerDown,
    handleSashKeyDown
  };
}
