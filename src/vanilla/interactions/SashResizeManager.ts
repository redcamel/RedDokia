import {
  type PreparedSashAxisSession,
  applySashAxisDelta,
  prepareSashAxisSession,
} from '../../core/sashResizeController';
import {
  cloneLayoutTree,
  equalizeSplitChildrenInTree,
} from '../../core/treeOps';
import type {
  RedDokiaLayoutState,
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
  SplitNode,
} from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript 1D & 2D orthogonal corner sash resize manager with keyboard accessibility.
 * Uses `prepareSashAxisSession` and `applySashAxisDelta` static TypedArray buffers for zero-allocation 120fps drag resizing.
 *
 * @ko `prepareSashAxisSession` 및 `applySashAxisDelta` 정적 TypedArray 스크래치 버퍼를 활용하여 1축 분할 새시, 2D 직교 코너 교차점 드래그 및 키보드 방향키 새시 리사이즈를 무할당(Zero-Allocation) 120fps로 처리하는 매니저입니다.
 */
export class SashResizeManager {
  private store: RedDokiaStore;
  private getGridElement: () => HTMLElement | null;
  private rafId = 0;

  // Reusable active session state (zero per-frame heap allocation)
  private active1D = false;
  private workingTree: SplitNode | null = null;
  private initialDragState: RedDokiaLayoutState | null = null;
  private recordedDragHistory = false;
  private session1D: PreparedSashAxisSession | null = null;
  private isHoriz1D = true;
  private startX = 0;
  private startY = 0;
  private currentX = 0;
  private currentY = 0;

  private active2D = false;
  private sessionHoriz2D: PreparedSashAxisSession | null = null;
  private sessionVert2D: PreparedSashAxisSession | null = null;

  private boundOnMove1D: (ev: PointerEvent) => void;
  private boundOnUp1D: () => void;
  private boundOnMove2D: (ev: PointerEvent) => void;
  private boundOnUp2D: () => void;
  private boundApply1DFrame: () => void;
  private boundApply2DFrame: () => void;

  constructor(
    store: RedDokiaStore,
    getGridElement: () => HTMLElement | null
  ) {
    this.store = store;
    this.getGridElement = getGridElement;

    this.boundApply1DFrame = () => {
      this.rafId = 0;
      if (!this.active1D || !this.session1D || !this.workingTree) return;
      const deltaPx = this.isHoriz1D
        ? this.currentX - this.startX
        : this.currentY - this.startY;
      if (Math.abs(deltaPx) > 0 && !this.recordedDragHistory && this.initialDragState) {
        this.store.history.push(this.initialDragState);
        this.recordedDragHistory = true;
      }
      applySashAxisDelta(this.session1D, deltaPx);
      this.store.layoutState = {
        ...this.store.layoutState,
        rootGrid: this.workingTree,
      };
      this.store.notify();
    };

    this.boundOnMove1D = (ev: PointerEvent) => {
      if (!this.active1D) return;
      this.currentX = ev.clientX;
      this.currentY = ev.clientY;
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.boundApply1DFrame);
      }
    };

    this.boundOnUp1D = () => {
      if (!this.active1D) return;
      this.active1D = false;
      this.session1D = null;
      const finalTree = this.workingTree;
      const didMove = this.recordedDragHistory;
      this.workingTree = null;
      this.initialDragState = null;
      this.recordedDragHistory = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.boundOnMove1D);
      window.removeEventListener('pointerup', this.boundOnUp1D);
      if (finalTree && didMove) {
        this.store.setLayoutState(
          (prev) => ({
            ...prev,
            rootGrid: finalTree,
          }),
          { recordHistory: false }
        );
      }
    };

    this.boundApply2DFrame = () => {
      this.rafId = 0;
      if (
        !this.active2D ||
        !this.sessionHoriz2D ||
        !this.sessionVert2D ||
        !this.workingTree
      ) {
        return;
      }
      const dx = this.currentX - this.startX;
      const dy = this.currentY - this.startY;
      if ((Math.abs(dx) > 0 || Math.abs(dy) > 0) && !this.recordedDragHistory && this.initialDragState) {
        this.store.history.push(this.initialDragState);
        this.recordedDragHistory = true;
      }
      applySashAxisDelta(this.sessionHoriz2D, dx);
      applySashAxisDelta(this.sessionVert2D, dy);
      this.store.layoutState = {
        ...this.store.layoutState,
        rootGrid: this.workingTree,
      };
      this.store.notify();
    };

    this.boundOnMove2D = (ev: PointerEvent) => {
      if (!this.active2D) return;
      this.currentX = ev.clientX;
      this.currentY = ev.clientY;
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.boundApply2DFrame);
      }
    };

    this.boundOnUp2D = () => {
      if (!this.active2D) return;
      this.active2D = false;
      this.sessionHoriz2D = null;
      this.sessionVert2D = null;
      const finalTree = this.workingTree;
      const didMove = this.recordedDragHistory;
      this.workingTree = null;
      this.initialDragState = null;
      this.recordedDragHistory = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.boundOnMove2D);
      window.removeEventListener('pointerup', this.boundOnUp2D);
      if (finalTree && didMove) {
        this.store.setLayoutState(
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

    const cloned = cloneLayoutTree(this.store.layoutState.rootGrid);
    const session = prepareSashAxisSession(
      cloned,
      sash,
      geometry.nodeRects,
      0,
      this.store.getViewsRecord(),
      this.store.layoutState.edgeDrawerSlots
    );
    if (!session) return;

    this.active1D = true;
    this.workingTree = cloned;
    this.initialDragState = this.store.layoutState;
    this.recordedDragHistory = false;
    this.session1D = session;
    this.isHoriz1D = sash.orientation === 'horizontal';
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.currentX = e.clientX;
    this.currentY = e.clientY;

    document.body.style.cursor =
      sash.orientation === 'horizontal' ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.boundOnMove1D);
    window.addEventListener('pointerup', this.boundOnUp1D);
  }

  public handleCornerSashPointerDown(
    e: PointerEvent,
    corner: SashIntersectionGeometry,
    geometry: SolvedGeometry
  ): void {
    e.preventDefault();
    e.stopPropagation();

    const cloned = cloneLayoutTree(this.store.layoutState.rootGrid);
    const viewsRec = this.store.getViewsRecord();
    const drawers = this.store.layoutState.edgeDrawerSlots;
    const sessionH = prepareSashAxisSession(
      cloned,
      corner.horizSash,
      geometry.nodeRects,
      0,
      viewsRec,
      drawers
    );
    const sessionV = prepareSashAxisSession(
      cloned,
      corner.vertSash,
      geometry.nodeRects,
      1,
      viewsRec,
      drawers
    );
    if (!sessionH || !sessionV) return;

    this.active2D = true;
    this.workingTree = cloned;
    this.initialDragState = this.store.layoutState;
    this.recordedDragHistory = false;
    this.sessionHoriz2D = sessionH;
    this.sessionVert2D = sessionV;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.currentX = e.clientX;
    this.currentY = e.clientY;

    document.body.style.cursor = 'move';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.boundOnMove2D);
    window.addEventListener('pointerup', this.boundOnUp2D);
  }

  public handleSashDoubleClick(sash: SashGeometry): void {
    this.store.setLayoutState((prev) => ({
      ...prev,
      rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, sash.splitId),
    }));
  }

  public handleCornerSashDoubleClick(corner: SashIntersectionGeometry): void {
    this.store.setLayoutState((prev) => {
      const step1 = equalizeSplitChildrenInTree(
        prev.rootGrid,
        corner.horizSash.splitId
      );
      const step2 = equalizeSplitChildrenInTree(
        step1,
        corner.vertSash.splitId
      );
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
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      this.store.keyboardResizingSashId =
        this.store.keyboardResizingSashId === sash.id ? null : sash.id;
      this.store.notify();
      return;
    }

    if (e.key === 'Escape') {
      if (this.store.keyboardResizingSashId === sash.id) {
        e.preventDefault();
        e.stopPropagation();
        this.store.keyboardResizingSashId = null;
        this.store.notify();
      }
      return;
    }

    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      this.store.setLayoutState((prev) => ({
        ...prev,
        rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, sash.splitId),
      }));
      return;
    }

    const isHoriz = sash.orientation === 'horizontal';
    const isMinus =
      (isHoriz && e.key === 'ArrowLeft') || (!isHoriz && e.key === 'ArrowUp');
    const isPlus =
      (isHoriz && e.key === 'ArrowRight') ||
      (!isHoriz && e.key === 'ArrowDown');

    if (!isMinus && !isPlus) return;

    e.preventDefault();
    e.stopPropagation();
    const stepPx = e.shiftKey ? 48 : 16;
    const deltaPx = isPlus ? stepPx : -stepPx;

    const cloned = cloneLayoutTree(this.store.layoutState.rootGrid);
    const session = prepareSashAxisSession(
      cloned,
      sash,
      geometry.nodeRects,
      0,
      this.store.getViewsRecord(),
      this.store.layoutState.edgeDrawerSlots
    );
    if (!session) return;
    applySashAxisDelta(session, deltaPx);
    this.store.setLayoutState((prev) => ({
      ...prev,
      rootGrid: cloned,
    }));
  }

  public startKeyboardResizeActiveSash(geometry: SolvedGeometry): void {
    if (geometry.sashes.length === 0) return;
    const firstSash = geometry.sashes[0];
    this.store.focusedSashId = firstSash.id;
    this.store.keyboardResizingSashId = firstSash.id;
    this.store.notify();
    const gridEl = this.getGridElement();
    const sashEl = gridEl?.querySelector<HTMLElement>(
      `[data-sash-id="${firstSash.id}"]`
    );
    sashEl?.focus();
  }

  public destroy(): void {
    this.boundOnUp1D();
    this.boundOnUp2D();
  }
}
