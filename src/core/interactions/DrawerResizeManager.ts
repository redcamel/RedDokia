import { cloneLayoutTree } from '../treeOps';
import type { EdgeSlot, GroupGeometry, LayoutNode } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript 120fps slide-over drawer sash resize manager.
 *
 * @ko 슬라이드 오버(Slide-Over) 드로어 오버레이 패널의 리사이즈를 120fps로 처리하는 순수 TypeScript 매니저입니다.
 */
export class DrawerResizeManager {
  #store: RedDokiaStore;
  #rafId = 0;

  #active = false;
  #activeSlot: EdgeSlot | null = null;
  #startX = 0;
  #startY = 0;
  #currentX = 0;
  #currentY = 0;
  #initialWidth = 0;
  #initialHeight = 0;
  #isBottom = false;
  #isLeft = false;
  #lastCommittedSize = 0;

  #boundOnMove: (ev: PointerEvent) => void;
  #boundOnUp: () => void;
  #boundApplyFrame: () => void;

  constructor(store: RedDokiaStore) {
    this.#store = store;

    this.#boundApplyFrame = () => {
      this.#rafId = 0;
      if (!this.#active || !this.#activeSlot) return;
      const slot = this.#activeSlot;
      const { width, height } = this.#store.containerSize;

      let nextPixelSize: number;
      if (this.#isBottom) {
        const dy = this.#startY - this.#currentY;
        const maxH = Math.max(180, Math.round(height * 0.78));
        nextPixelSize = Math.max(
          110,
          Math.min(maxH, Math.round(this.#initialHeight + dy))
        );
      } else {
        const dx = this.#isLeft
          ? this.#currentX - this.#startX
          : this.#startX - this.#currentX;
        const maxW = Math.max(220, Math.round(width * 0.72));
        nextPixelSize = Math.max(
          160,
          Math.min(maxW, Math.round(this.#initialWidth + dx))
        );
      }

      this.#lastCommittedSize = nextPixelSize;
      this.#store.drawerSizeOverrides = {
        ...this.#store.drawerSizeOverrides,
        [slot]: nextPixelSize,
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
      const finishedSlot = this.#activeSlot;
      const committedSize = this.#lastCommittedSize;
      this.#active = false;
      this.#activeSlot = null;
      if (this.#rafId) {
        cancelAnimationFrame(this.#rafId);
        this.#rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.#boundOnMove);
      window.removeEventListener('pointerup', this.#boundOnUp);

      if (finishedSlot && committedSize > 0) {
        const nextOverrides = { ...this.#store.drawerSizeOverrides };
        delete nextOverrides[finishedSlot];
        if (finishedSlot !== 'bottom') {
          const prefix = finishedSlot.startsWith('left') ? 'left' : 'right';
          for (const k of Object.keys(nextOverrides) as EdgeSlot[]) {
            if (k.startsWith(prefix)) {
              delete nextOverrides[k];
            }
          }
        }
        this.#store.drawerSizeOverrides = nextOverrides;
        this.#lastCommittedSize = 0;

        this.#store.setLayoutState((prev) => {
          const clone = cloneLayoutTree(prev.rootGrid);
          const updateDrawerSize = (node: LayoutNode) => {
            if (node.type === 'group') {
              const { edgeSlot } = node;
              if (
                edgeSlot === finishedSlot ||
                (finishedSlot !== 'bottom' &&
                  edgeSlot &&
                  edgeSlot.startsWith(
                    finishedSlot.startsWith('left') ? 'left' : 'right'
                  ) &&
                  prev.edgeDrawerSlots?.[edgeSlot])
              ) {
                node.size = committedSize;
                node.cachedSize = committedSize;
              }
            } else {
              for (let i = 0; i < node.children.length; i++) {
                updateDrawerSize(node.children[i]);
              }
            }
          };
          updateDrawerSize(clone);
          return {
            ...prev,
            rootGrid: clone,
          };
        });
      }
    };
  }

  public handleDrawerResizePointerDown(
    e: PointerEvent,
    slot: EdgeSlot,
    groupGeom: GroupGeometry
  ): void {
    e.preventDefault();
    e.stopPropagation();

    const { clientX, clientY } = e;
    const { width, height } = groupGeom;
    this.#active = true;
    this.#activeSlot = slot;
    this.#startX = clientX;
    this.#startY = clientY;
    this.#currentX = clientX;
    this.#currentY = clientY;
    this.#initialWidth = width;
    this.#initialHeight = height;
    this.#isBottom = slot === 'bottom';
    this.#isLeft = slot === 'left-top' || slot === 'left-bottom';

    document.body.style.cursor = this.#isBottom ? 'row-resize' : 'col-resize';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.#boundOnMove);
    window.addEventListener('pointerup', this.#boundOnUp);
  }

  public destroy(): void {
    this.#boundOnUp();
  }
}
