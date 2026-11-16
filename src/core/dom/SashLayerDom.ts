import type {
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { SashResizeManager } from '../interactions/SashResizeManager';

/**
 * Vanilla DOM renderer for 1D Split Sashes (`.rd-sash`) and 2D Orthogonal Corner Intersections (`.rd-corner-sash`).
 *
 * @ko 1축 분할 새시(`.rd-sash`)와 2D 직교 코너 교차점(`.rd-corner-sash`)을 키 기반 DOM 캐싱으로 렌더링하는 컨트롤러입니다.
 */
export class SashLayerDom {
  #store: RedDokiaStore;
  #gridEl: HTMLElement;
  #sashManager: SashResizeManager;

  #sashElements: Map<string, HTMLDivElement> = new Map();
  #cornerElements: Map<string, HTMLDivElement> = new Map();
  #latestSashes: Map<string, SashGeometry> = new Map();
  #latestCorners: Map<string, SashIntersectionGeometry> = new Map();
  #latestGeometry: SolvedGeometry | null = null;

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    sashManager: SashResizeManager
  ) {
    this.#store = store;
    this.#gridEl = gridEl;
    this.#sashManager = sashManager;
  }

  #bindDragHighlight(el: HTMLElement): void {
    el.setAttribute('data-dragging', 'true');
    const clear = () => {
      el.removeAttribute('data-dragging');
      window.removeEventListener('pointerup', clear);
      window.removeEventListener('pointercancel', clear);
    };
    window.addEventListener('pointerup', clear);
    window.addEventListener('pointercancel', clear);
  }

  public sync(geometry: SolvedGeometry): void {
    this.#latestGeometry = geometry;
    const { sashResizeTooltip, cornerSashResizeTooltip } =
      this.#store.getLocaleStrings();
    const { sashes, intersections } = geometry;

    // 1. Sync 1D Sashes
    const activeSashIds = new Set<string>();
    this.#latestSashes.clear();

    for (let i = 0; i < sashes.length; i++) {
      const sash = sashes[i];
      const { id: sashId, orientation, beforeId, afterId, rect } = sash;
      activeSashIds.add(sashId);
      this.#latestSashes.set(sashId, sash);

      let el = this.#sashElements.get(sashId);
      if (!el) {
        el = document.createElement('div');
        el.setAttribute('role', 'separator');
        el.setAttribute('data-sash-id', sashId);
        el.tabIndex = 0;

        const lineEl = document.createElement('div');
        lineEl.className = 'rd-sash__line';
        const gripEl = document.createElement('span');
        gripEl.className = 'rd-sash__grip';
        lineEl.appendChild(gripEl);
        el.appendChild(lineEl);

        const targetEl = el;
        el.addEventListener('pointerdown', (e) => {
          const curSash = this.#latestSashes.get(sashId);
          if (curSash && this.#latestGeometry) {
            this.#bindDragHighlight(targetEl);
            this.#sashManager.handleSashPointerDown(
              e,
              curSash,
              this.#latestGeometry
            );
          }
        });
        el.addEventListener('dblclick', () => {
          const curSash = this.#latestSashes.get(sashId);
          if (curSash) {
            this.#sashManager.handleSashDoubleClick(curSash);
          }
        });
        el.addEventListener('focus', () => {
          this.#store.focusedSashId = sashId;
        });
        el.addEventListener('blur', () => {
          if (this.#store.focusedSashId === sashId) {
            this.#store.focusedSashId = null;
          }
          if (this.#store.keyboardResizingSashId === sashId) {
            this.#store.keyboardResizingSashId = null;
            this.#store.notify();
          }
        });
        el.addEventListener('keydown', (e) => {
          const curSash = this.#latestSashes.get(sashId);
          if (curSash && this.#latestGeometry) {
            this.#sashManager.handleSashKeyDown(
              e,
              curSash,
              this.#latestGeometry
            );
          }
        });
        this.#gridEl.appendChild(el);
        this.#sashElements.set(sashId, el);
      }

      const isKbdActive = this.#store.keyboardResizingSashId === sashId;
      const isHoriz = orientation === 'horizontal';
      el.setAttribute('aria-orientation', orientation);
      el.setAttribute('aria-label', `Resize ${beforeId} and ${afterId}`);
      el.className = `rd-sash ${isHoriz ? 'rd-sash--horiz' : 'rd-sash--vert'}${
        isKbdActive ? ' kbd-active' : ''
      }`;
      el.style.position = 'absolute';
      el.style.left = `${rect.left}px`;
      el.style.top = `${rect.top}px`;
      el.style.width = `${rect.width}px`;
      el.style.height = `${rect.height}px`;
      el.title = sashResizeTooltip;
    }

    for (const [id, el] of this.#sashElements.entries()) {
      if (!activeSashIds.has(id)) {
        el.remove();
        this.#sashElements.delete(id);
      }
    }

    // 2. Sync 2D Corner Intersections
    const activeCornerIds = new Set<string>();
    this.#latestCorners.clear();

    for (let i = 0; i < intersections.length; i++) {
      const corner = intersections[i];
      const { id: cornerId, rect } = corner;
      activeCornerIds.add(cornerId);
      this.#latestCorners.set(cornerId, corner);

      let el = this.#cornerElements.get(cornerId);
      if (!el) {
        el = document.createElement('div');
        el.className = 'rd-corner-sash';
        el.setAttribute('role', 'separator');
        el.tabIndex = 0;
        const dotEl = document.createElement('div');
        dotEl.className = 'rd-corner-sash__dot';
        el.appendChild(dotEl);

        const targetEl = el;
        el.addEventListener('pointerdown', (e) => {
          const curCorner = this.#latestCorners.get(cornerId);
          if (curCorner && this.#latestGeometry) {
            this.#bindDragHighlight(targetEl);
            this.#sashManager.handleCornerSashPointerDown(
              e,
              curCorner,
              this.#latestGeometry
            );
          }
        });
        el.addEventListener('dblclick', () => {
          const curCorner = this.#latestCorners.get(cornerId);
          if (curCorner) {
            this.#sashManager.handleCornerSashDoubleClick(curCorner);
          }
        });
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            const curCorner = this.#latestCorners.get(cornerId);
            if (curCorner) {
              this.#sashManager.handleCornerSashDoubleClick(curCorner);
            }
          }
        });
        this.#gridEl.appendChild(el);
        this.#cornerElements.set(cornerId, el);
      }

      el.setAttribute('aria-label', `Resize corner ${cornerId}`);
      el.style.position = 'absolute';
      el.style.left = `${rect.left}px`;
      el.style.top = `${rect.top}px`;
      el.style.width = `${rect.width}px`;
      el.style.height = `${rect.height}px`;
      el.style.zIndex = '25';
      el.title = cornerSashResizeTooltip;
    }

    for (const [id, el] of this.#cornerElements.entries()) {
      if (!activeCornerIds.has(id)) {
        el.remove();
        this.#cornerElements.delete(id);
      }
    }
  }

  public destroy(): void {
    for (const el of this.#sashElements.values()) {
      el.remove();
    }
    this.#sashElements.clear();

    for (const el of this.#cornerElements.values()) {
      el.remove();
    }
    this.#cornerElements.clear();
  }
}
