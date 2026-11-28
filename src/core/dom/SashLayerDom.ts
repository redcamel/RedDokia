import type {
  RedDokiaSashGeometry,
  RedDokiaSolvedGeometry,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { SashResizeManager } from '../interactions/SashResizeManager';

/**
 * Vanilla DOM renderer for 1D Split Sashes (`.rd-sash`).
 *
 * @ko 1축 분할 새시(`.rd-sash`)를 키 기반 DOM 캐싱으로 렌더링하는 컨트롤러입니다.
 */
export class SashLayerDom {
  #store: RedDokiaStore;
  #gridEl: HTMLElement;
  #sashManager: SashResizeManager;

  #sashElements: Map<string, HTMLDivElement> = new Map();
  #latestSashes: Map<string, RedDokiaSashGeometry> = new Map();
  #activeSashIds: Set<string> = new Set();
  #latestGeometry: RedDokiaSolvedGeometry | null = null;

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    sashManager: SashResizeManager
  ) {
    this.#store = store;
    this.#gridEl = gridEl;
    this.#sashManager = sashManager;
  }

  #activeHighlightCleanup: (() => void) | null = null;

  #bindDragHighlight(el: HTMLElement): void {
    this.#activeHighlightCleanup?.();
    el.setAttribute('data-dragging', 'true');
    const clear = () => {
      el.removeAttribute('data-dragging');
      window.removeEventListener('pointerup', clear);
      window.removeEventListener('pointercancel', clear);
      if (this.#activeHighlightCleanup === clear) {
        this.#activeHighlightCleanup = null;
      }
    };
    this.#activeHighlightCleanup = clear;
    window.addEventListener('pointerup', clear);
    window.addEventListener('pointercancel', clear);
  }

  public sync(geometry: RedDokiaSolvedGeometry): void {
    this.#latestGeometry = geometry;
    const { sashResizeTooltip } = this.#store.getLocaleStrings();
    const { sashes } = geometry;

    // 1. Sync 1D Sashes
    const activeSashIds = this.#activeSashIds;
    activeSashIds.clear();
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
        el.style.position = 'absolute';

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
        this.#gridEl.appendChild(el);
        this.#sashElements.set(sashId, el);
      }

      const isHoriz = orientation === 'horizontal';
      const nextClass = `rd-sash ${isHoriz ? 'rd-sash--horiz' : 'rd-sash--vert'}`;
      if (el.className !== nextClass) {
        el.className = nextClass;
      }
      if (el.getAttribute('aria-orientation') !== orientation) {
        el.setAttribute('aria-orientation', orientation);
      }
      const nextAriaLabel = `Resize ${beforeId} and ${afterId}`;
      if (el.getAttribute('aria-label') !== nextAriaLabel) {
        el.setAttribute('aria-label', nextAriaLabel);
      }
      if (el.title !== sashResizeTooltip) {
        el.title = sashResizeTooltip;
      }
      el.style.left = `${rect.left}px`;
      el.style.top = `${rect.top}px`;
      el.style.width = `${rect.width}px`;
      el.style.height = `${rect.height}px`;
    }

    for (const [id, el] of this.#sashElements.entries()) {
      if (!activeSashIds.has(id)) {
        el.remove();
        this.#sashElements.delete(id);
      }
    }
  }

  public destroy(): void {
    this.#activeHighlightCleanup?.();
    for (const el of this.#sashElements.values()) {
      el.remove();
    }
    this.#sashElements.clear();
  }
}
