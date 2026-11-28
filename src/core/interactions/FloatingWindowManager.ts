import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import { normalizeFloatingZOrders } from './floatingUtils';

/**
 * Pure TypeScript floating window drag, z-order promotion, and 8-direction resize manager.
 *
 * @ko 플로팅 창의 드래그 이동, Z-Order 포커스 승격 및 8방향 리사이즈를 처리하는 순수 TypeScript 매니저입니다.
 */
export class FloatingWindowManager {
  #store: RedDokiaStore;
  #rafId = 0;

  // Reusable scalar drag and resize state (zero per-frame allocations)
  #dragActive = false;
  #dragWinId = '';
  #dragStartX = 0;
  #dragStartY = 0;
  #dragCurX = 0;
  #dragCurY = 0;
  #dragOrigLeft = 0;
  #dragOrigTop = 0;
  #dragWinWidth = 0;
  #dragWinHeight = 0;

  #resizeActive = false;
  #resizeWinId = '';
  #resizeDir: FloatingResizeDirection = 'se';
  #resizeStartX = 0;
  #resizeStartY = 0;
  #resizeCurX = 0;
  #resizeCurY = 0;
  #resizeOrigLeft = 0;
  #resizeOrigTop = 0;
  #resizeOrigWidth = 0;
  #resizeOrigHeight = 0;
  #resizeMinW = 240;
  #resizeMinH = 160;
  #resizeMaxW = 9999;
  #resizeMaxH = 9999;

  #boundOnDragMove: (ev: PointerEvent) => void;
  #boundOnDragUp: () => void;
  #boundApplyDragFrame: () => void;

  #boundOnResizeMove: (ev: PointerEvent) => void;
  #boundOnResizeUp: () => void;
  #boundApplyResizeFrame: () => void;

  constructor(store: RedDokiaStore) {
    this.#store = store;

    this.#boundApplyDragFrame = () => {
      this.#rafId = 0;
      if (!this.#dragActive) return;

      const dx = this.#dragCurX - this.#dragStartX;
      const dy = this.#dragCurY - this.#dragStartY;
      const { width: containerWidth, height: containerHeight } =
        this.#store.containerSize;
      const maxLeft = Math.max(0, containerWidth - this.#dragWinWidth);
      const maxTop = Math.max(0, containerHeight - this.#dragWinHeight);
      const rawLeft = Math.max(0, Math.min(maxLeft, this.#dragOrigLeft + dx));
      const rawTop = Math.max(0, Math.min(maxTop, this.#dragOrigTop + dy));

      const prev = this.#store.layoutState;
      this.#store.layoutState = {
        ...prev,
        floatingGroups: (prev.floatingGroups || []).map((fg) =>
          fg.id === this.#dragWinId
            ? {
                ...fg,
                left: Math.round(rawLeft),
                top: Math.round(rawTop),
              }
            : fg
        ),
      };
      this.#store.notify();
    };

    this.#boundOnDragMove = (ev: PointerEvent) => {
      if (!this.#dragActive) return;
      const { clientX, clientY } = ev;
      this.#dragCurX = clientX;
      this.#dragCurY = clientY;
      if (!this.#rafId) {
        this.#rafId = requestAnimationFrame(this.#boundApplyDragFrame);
      }
    };

    this.#boundOnDragUp = () => {
      if (!this.#dragActive) return;
      this.#dragActive = false;
      if (this.#rafId) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.#boundOnDragMove);
      window.removeEventListener('pointerup', this.#boundOnDragUp);
      window.removeEventListener('pointercancel', this.#boundOnDragUp);
      this.#store.setLayoutState((prev) => ({ ...prev }));
    };

    this.#boundApplyResizeFrame = () => {
      this.#rafId = 0;
      if (!this.#resizeActive) return;
      const dx = this.#resizeCurX - this.#resizeStartX;
      const dy = this.#resizeCurY - this.#resizeStartY;
      const dir = this.#resizeDir;

      let nextLeft = this.#resizeOrigLeft;
      let nextTop = this.#resizeOrigTop;
      let nextWidth = this.#resizeOrigWidth;
      let nextHeight = this.#resizeOrigHeight;

      if (dir.includes('e')) {
        nextWidth = Math.max(
          this.#resizeMinW,
          Math.min(this.#resizeMaxW, this.#resizeOrigWidth + dx)
        );
      }
      if (dir.includes('s')) {
        nextHeight = Math.max(
          this.#resizeMinH,
          Math.min(this.#resizeMaxH, this.#resizeOrigHeight + dy)
        );
      }
      if (dir.includes('w')) {
        const candidateW = Math.max(
          this.#resizeMinW,
          Math.min(this.#resizeMaxW, this.#resizeOrigWidth - dx)
        );
        nextLeft = this.#resizeOrigLeft + (this.#resizeOrigWidth - candidateW);
        nextWidth = candidateW;
      }
      if (dir.includes('n')) {
        const candidateH = Math.max(
          this.#resizeMinH,
          Math.min(this.#resizeMaxH, this.#resizeOrigHeight - dy)
        );
        nextTop = Math.max(
          0,
          this.#resizeOrigTop + (this.#resizeOrigHeight - candidateH)
        );
        nextHeight = candidateH;
      }

      const prev = this.#store.layoutState;
      this.#store.layoutState = {
        ...prev,
        floatingGroups: (prev.floatingGroups || []).map((fg) =>
          fg.id === this.#resizeWinId
            ? {
                ...fg,
                left: Math.round(nextLeft),
                top: Math.round(nextTop),
                width: Math.round(nextWidth),
                height: Math.round(nextHeight),
              }
            : fg
        ),
      };
      this.#store.notify();
    };

    this.#boundOnResizeMove = (ev: PointerEvent) => {
      if (!this.#resizeActive) return;
      const { clientX, clientY } = ev;
      this.#resizeCurX = clientX;
      this.#resizeCurY = clientY;
      if (!this.#rafId) {
        this.#rafId = requestAnimationFrame(this.#boundApplyResizeFrame);
      }
    };

    this.#boundOnResizeUp = () => {
      if (!this.#resizeActive) return;
      this.#resizeActive = false;
      if (this.#rafId) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.#boundOnResizeMove);
      window.removeEventListener('pointerup', this.#boundOnResizeUp);
      window.removeEventListener('pointercancel', this.#boundOnResizeUp);
      this.#store.setLayoutState((prev) => ({ ...prev }));
    };
  }

  public bringFloatingWindowToFront(floatingGroupId: string): void {
    this.#store.setLayoutState(
      (prev) => {
        const list = prev.floatingGroups || [];
        const maxZ = list.reduce((m, fg) => Math.max(m, fg.zOrder || 0), 0);
        const target = list.find((fg) => fg.id === floatingGroupId);
        if (
          prev.activeGroupId === floatingGroupId &&
          target &&
          (target.zOrder || 0) === maxZ
        ) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: floatingGroupId,
          floatingGroups: normalizeFloatingZOrders(list, floatingGroupId),
        };
      }
    );
  }

  public handleFloatingHeaderPointerDown(
    e: PointerEvent,
    win: RedDokiaFloatingGroup
  ): void {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, input, .rd-tab:not(.edgebar-single)')) return;

    e.preventDefault();
    const { id, left, top, width, height } = win;
    const { clientX, clientY } = e;
    this.bringFloatingWindowToFront(id);

    this.#dragActive = true;
    this.#dragWinId = id;
    this.#dragStartX = clientX;
    this.#dragStartY = clientY;
    this.#dragCurX = clientX;
    this.#dragCurY = clientY;
    this.#dragOrigLeft = left;
    this.#dragOrigTop = top;
    this.#dragWinWidth = width;
    this.#dragWinHeight = height;

    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.#boundOnDragMove);
    window.addEventListener('pointerup', this.#boundOnDragUp);
    window.addEventListener('pointercancel', this.#boundOnDragUp);
  }

  public handleFloatingResizePointerDown(
    e: PointerEvent,
    win: RedDokiaFloatingGroup,
    dir: FloatingResizeDirection
  ): void {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const { id, activeViewId, views, left, top, width, height } = win;
    const { clientX, clientY } = e;
    this.bringFloatingWindowToFront(id);

    const viewsMap = this.#store.getViewsMap();
    const activeVid = activeViewId || views[0];
    const spec = activeVid ? viewsMap.get(activeVid) : undefined;

    this.#resizeActive = true;
    this.#resizeWinId = id;
    this.#resizeDir = dir;
    this.#resizeStartX = clientX;
    this.#resizeStartY = clientY;
    this.#resizeCurX = clientX;
    this.#resizeCurY = clientY;
    this.#resizeOrigLeft = left;
    this.#resizeOrigTop = top;
    this.#resizeOrigWidth = width;
    this.#resizeOrigHeight = height;
    this.#resizeMinW = Math.max(220, spec?.minWidth || 240);
    this.#resizeMinH = Math.max(140, (spec?.minHeight || 120) + 32);
    this.#resizeMaxW = spec?.maxWidth || 9999;
    this.#resizeMaxH = spec?.maxHeight ? spec.maxHeight + 32 : 9999;

    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.#boundOnResizeMove);
    window.addEventListener('pointerup', this.#boundOnResizeUp);
    window.addEventListener('pointercancel', this.#boundOnResizeUp);
  }

  public destroy(): void {
    const wasActive = this.#dragActive || this.#resizeActive;
    this.#dragActive = false;
    this.#resizeActive = false;
    if (this.#rafId) {
      cancelAnimationFrame(this.#rafId);
      this.#rafId = 0;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointermove', this.#boundOnDragMove);
      window.removeEventListener('pointerup', this.#boundOnDragUp);
      window.removeEventListener('pointercancel', this.#boundOnDragUp);
      window.removeEventListener('pointermove', this.#boundOnResizeMove);
      window.removeEventListener('pointerup', this.#boundOnResizeUp);
      window.removeEventListener('pointercancel', this.#boundOnResizeUp);
    }
    if (wasActive && typeof document !== 'undefined') {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
    }
  }
}
