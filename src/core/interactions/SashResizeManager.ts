import {
  type PreparedSashAxisSession,
  applySashAxisDelta,
  prepareSashAxisSession,
} from '../sashResizeSolver';
import {
  cloneLayoutTree,
  equalizeSplitChildrenInTree,
} from '../treeOps';
import type {
  RedDokiaSashGeometry,
  RedDokiaSolvedGeometry,
  RedDokiaSplitNode,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript 1D split sash resize manager.
 * Uses `prepareSashAxisSession` and `applySashAxisDelta` static TypedArray buffers for zero-allocation 120fps drag resizing.
 *
 * @ko `prepareSashAxisSession` 및 `applySashAxisDelta` 정적 TypedArray 스크래치 버퍼를 활용하여 1축 분할 새시 드래그 리사이즈를 무할당(Zero-Allocation) 120fps로 처리하는 매니저입니다.
 */
export class SashResizeManager {
  #store: RedDokiaStore;
  #rafId = 0;

  // Reusable active session state (zero per-frame heap allocation)
  #active = false;
  #workingTree: RedDokiaSplitNode | null = null;
  #didMove = false;
  #session: PreparedSashAxisSession | null = null;
  #isHoriz = true;
  #startX = 0;
  #startY = 0;
  #currentX = 0;
  #currentY = 0;

  #boundOnMove: (ev: PointerEvent) => void;
  #boundOnUp: () => void;
  #boundApplyFrame: () => void;

  constructor(store: RedDokiaStore) {
    this.#store = store;

    this.#boundApplyFrame = () => {
      this.#rafId = 0;
      if (!this.#active || !this.#session || !this.#workingTree) return;
      const deltaPx = this.#isHoriz
        ? this.#currentX - this.#startX
        : this.#currentY - this.#startY;
      if (Math.abs(deltaPx) > 0) {
        this.#didMove = true;
      }
      applySashAxisDelta(this.#session, deltaPx);
      this.#store.layoutState = {
        ...this.#store.layoutState,
        rootGrid: this.#workingTree,
      };
      this.#store.notify();
    };

    this.#boundOnMove = (ev: PointerEvent) => {
      if (!this.#active) return;
      const { clientX, clientY } = ev;
      this.#currentX = clientX;
      this.#currentY = clientY;
      if (!this.#rafId) {
        this.#rafId = requestAnimationFrame(this.#boundApplyFrame);
      }
    };

    this.#boundOnUp = () => {
      if (!this.#active) return;
      this.#active = false;
      this.#session = null;
      const finalTree = this.#workingTree;
      const didMove = this.#didMove;
      this.#workingTree = null;
      this.#didMove = false;
      if (this.#rafId) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.#boundOnMove);
      window.removeEventListener('pointerup', this.#boundOnUp);
      window.removeEventListener('pointercancel', this.#boundOnUp);
      if (finalTree && didMove) {
        this.#store.setLayoutState((prev) => ({
          ...prev,
          rootGrid: finalTree,
        }));
      }
    };
  }

  public handleSashPointerDown(
    e: PointerEvent,
    sash: RedDokiaSashGeometry,
    geometry: RedDokiaSolvedGeometry
  ): void {
    e.preventDefault();
    e.stopPropagation();

    const { rootGrid } = this.#store.layoutState;
    const cloned = cloneLayoutTree(rootGrid);
    const session = prepareSashAxisSession(
      cloned,
      sash,
      geometry.nodeRects,
      0,
      this.#store.getViewsRecord()
    );
    if (!session) return;

    const { clientX, clientY } = e;
    const isHoriz = sash.orientation === 'horizontal';
    this.#active = true;
    this.#workingTree = cloned;
    this.#didMove = false;
    this.#session = session;
    this.#isHoriz = isHoriz;
    this.#startX = clientX;
    this.#startY = clientY;
    this.#currentX = clientX;
    this.#currentY = clientY;

    document.body.style.cursor = isHoriz ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.#boundOnMove);
    window.addEventListener('pointerup', this.#boundOnUp);
    window.addEventListener('pointercancel', this.#boundOnUp);
  }

  public handleSashDoubleClick(sash: RedDokiaSashGeometry): void {
    const { splitId } = sash;
    this.#store.setLayoutState((prev) => ({
      ...prev,
      rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId),
    }));
  }

  public destroy(): void {
    const wasActive = this.#active || Boolean(this.#session);
    this.#active = false;
    this.#session = null;
    this.#workingTree = null;
    this.#didMove = false;
    if (this.#rafId) {
      cancelAnimationFrame(this.#rafId);
      this.#rafId = 0;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointermove', this.#boundOnMove);
      window.removeEventListener('pointerup', this.#boundOnUp);
      window.removeEventListener('pointercancel', this.#boundOnUp);
    }
    if (wasActive && typeof document !== 'undefined') {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
    }
  }
}
