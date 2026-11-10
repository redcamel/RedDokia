import type { SolvedGeometry } from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { SashResizeManager } from '../interactions/SashResizeManager';

/**
 * Vanilla DOM renderer for 1D split sashes (`.rd-sash`) and 2D orthogonal corner handles (`.rd-sash-corner`).
 *
 * @ko 1축 분할 새시(`.rd-sash`)와 2D 직교 코너 교차점 핸들(`.rd-sash-corner`)을 키 기반 DOM 캐싱으로 렌더링하는 컨트롤러입니다.
 */
export class SashLayerDom {
  private store: RedDokiaStore;
  private gridEl: HTMLElement;
  private sashManager: SashResizeManager;

  private sashElements: Map<string, HTMLDivElement> = new Map();
  private cornerElements: Map<string, HTMLDivElement> = new Map();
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

  public sync(geometry: SolvedGeometry): void {
    this.latestGeometry = geometry;
    const localeStrings = this.store.getLocaleStrings();

    const activeSashIds = new Set<string>();
    for (let i = 0; i < geometry.sashes.length; i++) {
      const sash = geometry.sashes[i];
      activeSashIds.add(sash.id);

      let el = this.sashElements.get(sash.id);
      if (!el) {
        el = document.createElement('div');
        el.setAttribute('role', 'separator');
        el.tabIndex = 0;
        const sashId = sash.id;
        el.addEventListener('focus', () => {
          this.store.focusedSashId = sashId;
        });
        el.addEventListener('blur', () => {
          if (this.store.focusedSashId === sashId) {
            this.store.focusedSashId = null;
          }
          if (this.store.keyboardResizingSashId === sashId) {
            this.store.keyboardResizingSashId = null;
          }
        });
        el.addEventListener('pointerdown', (e) => {
          const currentGeom = this.latestGeometry;
          const currentSash = currentGeom?.sashes.find((s) => s.id === sashId);
          if (currentGeom && currentSash) {
            this.sashManager.handleSashPointerDown(e, currentSash, currentGeom);
          }
        });
        el.addEventListener('dblclick', () => {
          const currentSash = this.latestGeometry?.sashes.find(
            (s) => s.id === sashId
          );
          if (currentSash) {
            this.sashManager.handleSashDoubleClick(currentSash);
          }
        });
        el.addEventListener('keydown', (e) => {
          const currentGeom = this.latestGeometry;
          const currentSash = currentGeom?.sashes.find((s) => s.id === sashId);
          if (currentGeom && currentSash) {
            this.sashManager.handleSashKeyDown(e, currentSash, currentGeom);
          }
        });
        this.sashElements.set(sash.id, el);
        this.gridEl.appendChild(el);
      }

      const isKbdActive =
        this.store.keyboardResizingSashId === sash.id ||
        this.store.focusedSashId === sash.id;
      el.setAttribute('data-sash-id', sash.id);
      el.setAttribute(
        'aria-orientation',
        sash.orientation === 'horizontal' ? 'vertical' : 'horizontal'
      );
      el.setAttribute(
        'aria-label',
        `Split resize sash (${sash.beforeId} / ${sash.afterId})`
      );
      el.className = `rd-sash ${sash.orientation}${
        isKbdActive ? ' kbd-active' : ''
      }`;
      el.title =
        localeStrings.sashResizeTooltip ||
        '드래그 또는 방향키(←→↑↓)로 크기 조절 · 더블클릭/Home 비율 초기화 · End 전체 균등 분할';
      el.style.top = `${sash.rect.top}px`;
      el.style.left = `${sash.rect.left}px`;
      el.style.width = `${sash.rect.width}px`;
      el.style.height = `${sash.rect.height}px`;
    }

    for (const [id, el] of this.sashElements.entries()) {
      if (!activeSashIds.has(id)) {
        el.remove();
        this.sashElements.delete(id);
      }
    }

    const activeCornerIds = new Set<string>();
    for (let i = 0; i < geometry.intersections.length; i++) {
      const corner = geometry.intersections[i];
      activeCornerIds.add(corner.id);

      let el = this.cornerElements.get(corner.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'rd-sash-corner';
        const cornerId = corner.id;
        el.addEventListener('pointerdown', (e) => {
          const currentGeom = this.latestGeometry;
          const currentCorner = currentGeom?.intersections.find(
            (c) => c.id === cornerId
          );
          if (currentGeom && currentCorner) {
            this.sashManager.handleCornerSashPointerDown(
              e,
              currentCorner,
              currentGeom
            );
          }
        });
        el.addEventListener('dblclick', () => {
          const currentCorner = this.latestGeometry?.intersections.find(
            (c) => c.id === cornerId
          );
          if (currentCorner) {
            this.sashManager.handleCornerSashDoubleClick(currentCorner);
          }
        });
        this.cornerElements.set(corner.id, el);
        this.gridEl.appendChild(el);
      }

      el.title =
        localeStrings.cornerSashResizeTooltip ||
        '2축 동시 리사이즈 (드래그: 가로+세로 동시 조절 · 더블클릭: 교차 분할 초기화)';
      el.style.top = `${corner.rect.top}px`;
      el.style.left = `${corner.rect.left}px`;
      el.style.width = `${corner.rect.width}px`;
      el.style.height = `${corner.rect.height}px`;
    }

    for (const [id, el] of this.cornerElements.entries()) {
      if (!activeCornerIds.has(id)) {
        el.remove();
        this.cornerElements.delete(id);
      }
    }
  }

  public destroy(): void {
    for (const el of this.sashElements.values()) el.remove();
    for (const el of this.cornerElements.values()) el.remove();
    this.sashElements.clear();
    this.cornerElements.clear();
  }
}
