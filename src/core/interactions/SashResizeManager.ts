import {
  type PreparedSashAxisSession,
  applySashAxisDelta,
  prepareSashAxisSession,
} from '../sashResizeController';
import {
  cloneLayoutTree,
  equalizeSplitChildrenInTree,
} from '../treeOps';
import type {
  RedDokiaLayoutState,
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
  SplitNode,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript 1D & 2D orthogonal corner sash resize manager with keyboard accessibility.
 * Uses `prepareSashAxisSession` and `applySashAxisDelta` static TypedArray buffers for zero-allocation 120fps drag resizing.
 *
 * @ko `prepareSashAxisSession` 및 `applySashAxisDelta` 정적 TypedArray 스크래치 버퍼를 활용하여 1축 분할 새시, 2D 직교 코너 교차점 드래그 및 키보드 방향키 새시 리사이즈를 무할당(Zero-Allocation) 120fps로 처리하는 매니저입니다.
 */
export class SashResizeManager {
  #store: RedDokiaStore;
  #getGridElement: () => HTMLElement | null;
  #rafId = 0;

  // Reusable active session state (zero per-frame heap allocation)
  #active1D = false;
  #workingTree: SplitNode | null = null;
  #initialDragState: RedDokiaLayoutState | null = null;
  #recordedDragHistory = false;
  #session1D: PreparedSashAxisSession | null = null;
  #isHoriz1D = true;
  #startX = 0;
  #startY = 0;
  #currentX = 0;
  #currentY = 0;

  #active2D = false;
  #sessionHoriz2D: PreparedSashAxisSession | null = null;
  #sessionVert2D: PreparedSashAxisSession | null = null;

  #boundOnMove1D: (ev: PointerEvent) => void;
  #boundOnUp1D: () => void;
  #boundOnMove2D: (ev: PointerEvent) => void;
  #boundOnUp2D: () => void;
  #boundApply1DFrame: () => void;
  #boundApply2DFrame: () => void;

  constructor(
    store: RedDokiaStore,
    getGridElement: () => HTMLElement | null
  ) {
    this.#store = store;
    this.#getGridElement = getGridElement;

    this.#boundApply1DFrame = () => {
      this.#rafId = 0;
      if (!this.#active1D || !this.#session1D || !this.#workingTree) return;
      const deltaPx = this.#isHoriz1D
        ? this.#currentX - this.#startX
        : this.#currentY - this.#startY;
      if (
        Math.abs(deltaPx) > 0 &&
        !this.#recordedDragHistory &&
        this.#initialDragState
      ) {
        this.#store.history.push(this.#initialDragState);
        this.#recordedDragHistory = true;
      }
      applySashAxisDelta(this.#session1D, deltaPx);
      this.#store.layoutState = {
        ...this.#store.layoutState,
        rootGrid: this.#workingTree,
      };
      this.#store.notify();
    };

    this.#boundOnMove1D = (ev: PointerEvent) => {
      if (!this.#active1D) return;
      const { clientX, clientY } = ev;
      this.#currentX = clientX;
      this.#currentY = clientY;
      if (!this.#rafId) {
        this.#rafId = requestAnimationFrame(this.#boundApply1DFrame);
      }
    };

    this.#boundOnUp1D = () => {
      if (!this.#active1D) return;
      this.#active1D = false;
      this.#session1D = null;
      const finalTree = this.#workingTree;
      const didMove = this.#recordedDragHistory;
      this.#workingTree = null;
      this.#initialDragState = null;
      this.#recordedDragHistory = false;
      if (this.#rafId) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.#boundOnMove1D);
      window.removeEventListener('pointerup', this.#boundOnUp1D);
      if (finalTree && didMove) {
        this.#store.setLayoutState(
          (prev) => ({
            ...prev,
            rootGrid: finalTree,
          }),
          { recordHistory: false }
        );
      }
    };

    this.#boundApply2DFrame = () => {
      this.#rafId = 0;
      if (
        !this.#active2D ||
        !this.#sessionHoriz2D ||
        !this.#sessionVert2D ||
        !this.#workingTree
      ) {
        return;
      }
      const dx = this.#currentX - this.#startX;
      const dy = this.#currentY - this.#startY;
      if (
        (Math.abs(dx) > 0 || Math.abs(dy) > 0) &&
        !this.#recordedDragHistory &&
        this.#initialDragState
      ) {
        this.#store.history.push(this.#initialDragState);
        this.#recordedDragHistory = true;
      }
      applySashAxisDelta(this.#sessionHoriz2D, dx);
      applySashAxisDelta(this.#sessionVert2D, dy);
      this.#store.layoutState = {
        ...this.#store.layoutState,
        rootGrid: this.#workingTree,
      };
      this.#store.notify();
    };

    this.#boundOnMove2D = (ev: PointerEvent) => {
      if (!this.#active2D) return;
      const { clientX, clientY } = ev;
      this.#currentX = clientX;
      this.#currentY = clientY;
      if (!this.#rafId) {
        this.#rafId = requestAnimationFrame(this.#boundApply2DFrame);
      }
    };

    this.#boundOnUp2D = () => {
      if (!this.#active2D) return;
      this.#active2D = false;
      this.#sessionHoriz2D = null;
      this.#sessionVert2D = null;
      const finalTree = this.#workingTree;
      const didMove = this.#recordedDragHistory;
      this.#workingTree = null;
      this.#initialDragState = null;
      this.#recordedDragHistory = false;
      if (this.#rafId) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.#boundOnMove2D);
      window.removeEventListener('pointerup', this.#boundOnUp2D);
      if (finalTree && didMove) {
        this.#store.setLayoutState(
          (prev) => ({
            ...prev,
            rootGrid: finalTree,
          }),
          { recordHistory: false }
        );
      }
    };
  }

  public handleSashPointerDown(
    e: PointerEvent,
    sash: SashGeometry,
    geometry: SolvedGeometry
  ): void {
    e.preventDefault();
    e.stopPropagation();

    const { rootGrid, edgeDrawerSlots } = this.#store.layoutState;
    const cloned = cloneLayoutTree(rootGrid);
    const session = prepareSashAxisSession(
      cloned,
      sash,
      geometry.nodeRects,
      0,
      this.#store.getViewsRecord(),
      edgeDrawerSlots
    );
    if (!session) return;

    const { clientX, clientY } = e;
    const isHoriz = sash.orientation === 'horizontal';
    this.#active1D = true;
    this.#workingTree = cloned;
    this.#initialDragState = this.#store.layoutState;
    this.#recordedDragHistory = false;
    this.#session1D = session;
    this.#isHoriz1D = isHoriz;
    this.#startX = clientX;
    this.#startY = clientY;
    this.#currentX = clientX;
    this.#currentY = clientY;

    document.body.style.cursor = isHoriz ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.#boundOnMove1D);
    window.addEventListener('pointerup', this.#boundOnUp1D);
  }

  public handleCornerSashPointerDown(
    e: PointerEvent,
    corner: SashIntersectionGeometry,
    geometry: SolvedGeometry
  ): void {
    e.preventDefault();
    e.stopPropagation();

    const { rootGrid, edgeDrawerSlots: drawers } = this.#store.layoutState;
    const { horizSash, vertSash } = corner;
    const { nodeRects } = geometry;
    const cloned = cloneLayoutTree(rootGrid);
    const viewsRec = this.#store.getViewsRecord();
    const sessionH = prepareSashAxisSession(
      cloned,
      horizSash,
      nodeRects,
      0,
      viewsRec,
      drawers
    );
    const sessionV = prepareSashAxisSession(
      cloned,
      vertSash,
      nodeRects,
      1,
      viewsRec,
      drawers
    );
    if (!sessionH || !sessionV) return;

    const { clientX, clientY } = e;
    this.#active2D = true;
    this.#workingTree = cloned;
    this.#initialDragState = this.#store.layoutState;
    this.#recordedDragHistory = false;
    this.#sessionHoriz2D = sessionH;
    this.#sessionVert2D = sessionV;
    this.#startX = clientX;
    this.#startY = clientY;
    this.#currentX = clientX;
    this.#currentY = clientY;

    document.body.style.cursor = 'move';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.#boundOnMove2D);
    window.addEventListener('pointerup', this.#boundOnUp2D);
  }

  public handleSashDoubleClick(sash: SashGeometry): void {
    const { splitId } = sash;
    this.#store.setLayoutState((prev) => ({
      ...prev,
      rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId),
    }));
  }

  public handleCornerSashDoubleClick(corner: SashIntersectionGeometry): void {
    const { horizSash, vertSash } = corner;
    this.#store.setLayoutState((prev) => {
      const step1 = equalizeSplitChildrenInTree(
        prev.rootGrid,
        horizSash.splitId
      );
      const step2 = equalizeSplitChildrenInTree(step1, vertSash.splitId);
      return {
        ...prev,
        rootGrid: step2,
      };
    });
  }

  public handleSashKeyDown(
    e: KeyboardEvent,
    sash: SashGeometry,
    geometry: SolvedGeometry
  ): void {
    const { key, shiftKey } = e;
    const { id: sashId, splitId, orientation } = sash;
    if (key === 'Enter' || key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      this.#store.keyboardResizingSashId =
        this.#store.keyboardResizingSashId === sashId ? null : sashId;
      this.#store.notify();
      return;
    }

    if (key === 'Escape') {
      if (this.#store.keyboardResizingSashId === sashId) {
        e.preventDefault();
        e.stopPropagation();
        this.#store.keyboardResizingSashId = null;
        this.#store.notify();
      }
      return;
    }

    if (key === 'Home' || key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      this.#store.setLayoutState((prev) => ({
        ...prev,
        rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId),
      }));
      return;
    }

    const isHoriz = orientation === 'horizontal';
    const isMinus =
      (isHoriz && key === 'ArrowLeft') || (!isHoriz && key === 'ArrowUp');
    const isPlus =
      (isHoriz && key === 'ArrowRight') || (!isHoriz && key === 'ArrowDown');

    if (!isMinus && !isPlus) return;

    e.preventDefault();
    e.stopPropagation();
    const stepPx = shiftKey ? 48 : 16;
    const deltaPx = isPlus ? stepPx : -stepPx;

    const { rootGrid, edgeDrawerSlots } = this.#store.layoutState;
    const cloned = cloneLayoutTree(rootGrid);
    const session = prepareSashAxisSession(
      cloned,
      sash,
      geometry.nodeRects,
      0,
      this.#store.getViewsRecord(),
      edgeDrawerSlots
    );
    if (!session) return;
    applySashAxisDelta(session, deltaPx);
    this.#store.setLayoutState((prev) => ({
      ...prev,
      rootGrid: cloned,
    }));
  }

  public startKeyboardResizeActiveSash(geometry: SolvedGeometry): void {
    const { sashes } = geometry;
    if (sashes.length === 0) return;
    const { id: firstSashId } = sashes[0];
    this.#store.focusedSashId = firstSashId;
    this.#store.keyboardResizingSashId = firstSashId;
    this.#store.notify();
    const gridEl = this.#getGridElement();
    const sashEl = gridEl?.querySelector<HTMLElement>(
      `[data-sash-id="${firstSashId}"]`
    );
    sashEl?.focus();
  }

  public destroy(): void {
    this.#boundOnUp1D();
    this.#boundOnUp2D();
  }
}
