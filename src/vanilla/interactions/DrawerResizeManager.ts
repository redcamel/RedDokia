import { cloneLayoutTree } from '../../core/treeOps';
import type { EdgeSlot, GroupGeometry, LayoutNode } from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';

/**
 * Pure TypeScript 120fps slide-over drawer sash resize manager.
 *
 * @ko 슬라이드 오버(Slide-Over) 드로어 오버레이 패널의 리사이즈를 120fps로 처리하는 순수 TypeScript 매니저입니다.
 */
export class DrawerResizeManager {
  private store: RedDokiaStore;
  private rafId = 0;

  private active = false;
  private activeSlot: EdgeSlot | null = null;
  private startX = 0;
  private startY = 0;
  private currentX = 0;
  private currentY = 0;
  private initialWidth = 0;
  private initialHeight = 0;
  private isBottom = false;
  private isLeft = false;
  private lastCommittedSize = 0;

  private boundOnMove: (ev: PointerEvent) => void;
  private boundOnUp: () => void;
  private boundApplyFrame: () => void;

  constructor(store: RedDokiaStore) {
    this.store = store;

    this.boundApplyFrame = () => {
      this.rafId = 0;
      if (!this.active || !this.activeSlot) return;
      const slot = this.activeSlot;
      const containerSize = this.store.containerSize;

      let nextPixelSize: number;
      if (this.isBottom) {
        const dy = this.startY - this.currentY;
        const maxH = Math.max(180, Math.round(containerSize.height * 0.78));
        nextPixelSize = Math.max(
          110,
          Math.min(maxH, Math.round(this.initialHeight + dy))
        );
      } else {
        const dx = this.isLeft
          ? this.currentX - this.startX
          : this.startX - this.currentX;
        const maxW = Math.max(220, Math.round(containerSize.width * 0.72));
        nextPixelSize = Math.max(
          160,
          Math.min(maxW, Math.round(this.initialWidth + dx))
        );
      }

      this.lastCommittedSize = nextPixelSize;
      this.store.drawerSizeOverrides = {
        ...this.store.drawerSizeOverrides,
        [slot]: nextPixelSize,
      };
      this.store.notify();
    };

    this.boundOnMove = (ev: PointerEvent) => {
      if (!this.active) return;
      this.currentX = ev.clientX;
      this.currentY = ev.clientY;
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.boundApplyFrame);
      }
    };

    this.boundOnUp = () => {
      if (!this.active) return;
      const finishedSlot = this.activeSlot;
      const committedSize = this.lastCommittedSize;
      this.active = false;
      this.activeSlot = null;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.boundOnMove);
      window.removeEventListener('pointerup', this.boundOnUp);

      if (finishedSlot && committedSize > 0) {
        const nextOverrides = { ...this.store.drawerSizeOverrides };
        delete nextOverrides[finishedSlot];
        if (finishedSlot !== 'bottom') {
          const prefix = finishedSlot.startsWith('left') ? 'left' : 'right';
          for (const k of Object.keys(nextOverrides) as EdgeSlot[]) {
            if (k.startsWith(prefix)) {
              delete nextOverrides[k];
            }
          }
        }
        this.store.drawerSizeOverrides = nextOverrides;
        this.lastCommittedSize = 0;

        this.store.setLayoutState((prev) => {
          const clone = cloneLayoutTree(prev.rootGrid);
          const updateDrawerSize = (node: LayoutNode) => {
            if (node.type === 'group') {
              if (
                node.edgeSlot === finishedSlot ||
                (finishedSlot !== 'bottom' &&
                  node.edgeSlot &&
                  node.edgeSlot.startsWith(
                    finishedSlot.startsWith('left') ? 'left' : 'right'
                  ) &&
                  prev.edgeDrawerSlots?.[node.edgeSlot])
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

    this.active = true;
    this.activeSlot = slot;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.currentX = e.clientX;
    this.currentY = e.clientY;
    this.initialWidth = groupGeom.width;
    this.initialHeight = groupGeom.height;
    this.isBottom = slot === 'bottom';
    this.isLeft = slot === 'left-top' || slot === 'left-bottom';

    document.body.style.cursor = this.isBottom ? 'row-resize' : 'col-resize';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.boundOnMove);
    window.addEventListener('pointerup', this.boundOnUp);
  }

  public destroy(): void {
    this.boundOnUp();
  }
}
