import type {
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
} from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { SashResizeManager } from '../interactions/SashResizeManager';

/**
 * Vanilla DOM renderer for 1D Split Sashes (`.rd-sash`) and 2D Orthogonal Corner Intersections (`.rd-corner-sash`).
 *
 * @ko 1축 분할 새시(`.rd-sash`)와 2D 직교 코너 교차점(`.rd-corner-sash`)을 키 기반 DOM 캐싱으로 렌더링하는 컨트롤러입니다.
 */
export class SashLayerDom {
  private store: RedDokiaStore;
  private gridEl: HTMLElement;
  private sashManager: SashResizeManager;

  private sashElements: Map<string, HTMLDivElement> = new Map();
  private cornerElements: Map<string, HTMLDivElement> = new Map();
  private latestSashes: Map<string, SashGeometry> = new Map();
  private latestCorners: Map<string, SashIntersectionGeometry> = new Map();
  private latestGeometry: SolvedGeometry | null = null;

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    sashManager: SashResizeManager
  ) {
    this.store = store;
    this.gridEl = gridEl;
    this.sashManager = sashManager;
  }

  private bindDragHighlight(el: HTMLElement): void {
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
    this.latestGeometry = geometry;
    const localeStrings = this.store.getLocaleStrings();

    // 1. Sync 1D Sashes
    const activeSashIds = new Set<string>();
    this.latestSashes.clear();

    for (let i = 0; i < geometry.sashes.length; i++) {
      const sash = geometry.sashes[i];
      activeSashIds.add(sash.id);
      this.latestSashes.set(sash.id, sash);

      let el = this.sashElements.get(sash.id);
      if (!el) {
        el = document.createElement('div');
        el.setAttribute('role', 'separator');
        el.setAttribute('data-sash-id', sash.id);
        el.tabIndex = 0;

        const lineEl = document.createElement('div');
        lineEl.className = 'rd-sash__line';
        const gripEl = document.createElement('span');
        gripEl.className = 'rd-sash__grip';
        lineEl.appendChild(gripEl);
        el.appendChild(lineEl);

        const sashId = sash.id;
        const targetEl = el;
        el.addEventListener('pointerdown', (e) => {
          const curSash = this.latestSashes.get(sashId);
          if (curSash && this.latestGeometry) {
            this.bindDragHighlight(targetEl);
            this.sashManager.handleSashPointerDown(
              e,
              curSash,
              this.latestGeometry
            );
          }
        });
        el.addEventListener('dblclick', () => {
          const curSash = this.latestSashes.get(sashId);
          if (curSash) {
            this.sashManager.handleSashDoubleClick(curSash);
          }
        });
        el.addEventListener('focus', () => {
          this.store.focusedSashId = sashId;
        });
        el.addEventListener('blur', () => {
          if (this.store.focusedSashId === sashId) {
            this.store.focusedSashId = null;
          }
          if (this.store.keyboardResizingSashId === sashId) {
            this.store.keyboardResizingSashId = null;
            this.store.notify();
          }
        });
        el.addEventListener('keydown', (e) => {
          const curSash = this.latestSashes.get(sashId);
          if (curSash && this.latestGeometry) {
            this.sashManager.handleSashKeyDown(e, curSash, this.latestGeometry);
          }
        });
        this.gridEl.appendChild(el);
        this.sashElements.set(sash.id, el);
      }

      const isKbdActive = this.store.keyboardResizingSashId === sash.id;
      const isHoriz = sash.orientation === 'horizontal';
      el.setAttribute('aria-orientation', sash.orientation);
      el.setAttribute(
        'aria-label',
        `Resize ${sash.beforeId} and ${sash.afterId}`
      );
      el.className = `rd-sash ${isHoriz ? 'rd-sash--horiz' : 'rd-sash--vert'}${
        isKbdActive ? ' kbd-active' : ''
      }`;
      el.style.position = 'absolute';
      el.style.left = `${sash.rect.left}px`;
      el.style.top = `${sash.rect.top}px`;
      el.style.width = `${sash.rect.width}px`;
      el.style.height = `${sash.rect.height}px`;
      el.title = localeStrings.sashResizeTooltip;
    }

    for (const [id, el] of this.sashElements.entries()) {
      if (!activeSashIds.has(id)) {
        el.remove();
        this.sashElements.delete(id);
      }
    }

    // 2. Sync 2D Corner Intersections
    const activeCornerIds = new Set<string>();
    this.latestCorners.clear();

    for (let i = 0; i < geometry.intersections.length; i++) {
      const corner = geometry.intersections[i];
      activeCornerIds.add(corner.id);
      this.latestCorners.set(corner.id, corner);

      let el = this.cornerElements.get(corner.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'rd-corner-sash';
        el.setAttribute('role', 'separator');
        el.tabIndex = 0;
        const dotEl = document.createElement('div');
        dotEl.className = 'rd-corner-sash__dot';
        el.appendChild(dotEl);

        const cornerId = corner.id;
        const targetEl = el;
        el.addEventListener('pointerdown', (e) => {
          const curCorner = this.latestCorners.get(cornerId);
          if (curCorner && this.latestGeometry) {
            this.bindDragHighlight(targetEl);
            this.sashManager.handleCornerSashPointerDown(
              e,
              curCorner,
              this.latestGeometry
            );
          }
        });
        el.addEventListener('dblclick', () => {
          const curCorner = this.latestCorners.get(cornerId);
          if (curCorner) {
            this.sashManager.handleCornerSashDoubleClick(curCorner);
          }
        });
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            const curCorner = this.latestCorners.get(cornerId);
            if (curCorner) {
              this.sashManager.handleCornerSashDoubleClick(curCorner);
            }
          }
        });
        this.gridEl.appendChild(el);
        this.cornerElements.set(corner.id, el);
      }

      el.setAttribute('aria-label', `Resize corner ${corner.id}`);
      el.style.position = 'absolute';
      el.style.left = `${corner.rect.left}px`;
      el.style.top = `${corner.rect.top}px`;
      el.style.width = `${corner.rect.width}px`;
      el.style.height = `${corner.rect.height}px`;
      el.style.zIndex = '25';
      el.title = localeStrings.cornerSashResizeTooltip;
    }

    for (const [id, el] of this.cornerElements.entries()) {
      if (!activeCornerIds.has(id)) {
        el.remove();
        this.cornerElements.delete(id);
      }
    }
  }

  public destroy(): void {
    for (const el of this.sashElements.values()) {
      el.remove();
    }
    this.sashElements.clear();

    for (const el of this.cornerElements.values()) {
      el.remove();
    }
    this.cornerElements.clear();
  }
}
