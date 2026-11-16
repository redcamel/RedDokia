import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
} from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import {
  computeMagneticFloatingSnap,
  normalizeFloatingZOrders,
} from './floatingUtils';

/**
 * Pure TypeScript floating window drag, magnetic snap, z-order promotion, and 8-direction resize manager.
 *
 * @ko 플로팅 창의 드래그 이동, 자석 스냅(Alt 우회 지원), Z-Order 포커스 승격 및 8방향 리사이즈를 처리하는 순수 TypeScript 매니저입니다.
 */
export class FloatingWindowManager {
  private store: RedDokiaStore;
  private rafId = 0;

  // Drag state
  private dragActive = false;
  private dragWinId = '';
  private dragStartX = 0;
  private dragStartY = 0;
  private dragCurX = 0;
  private dragCurY = 0;
  private dragOrigLeft = 0;
  private dragOrigTop = 0;
  private dragWidth = 0;
  private dragHeight = 0;
  private dragAltKey = false;

  // Resize state
  private resizeActive = false;
  private resizeWinId = '';
  private resizeDir: FloatingResizeDirection = 'se';
  private resizeStartX = 0;
  private resizeStartY = 0;
  private resizeCurX = 0;
  private resizeCurY = 0;
  private resizeOrigLeft = 0;
  private resizeOrigTop = 0;
  private resizeOrigWidth = 0;
  private resizeOrigHeight = 0;
  private resizeMinW = 240;
  private resizeMinH = 160;
  private resizeMaxW = 9999;
  private resizeMaxH = 9999;

  private boundOnDragMove: (ev: PointerEvent) => void;
  private boundOnDragUp: () => void;
  private boundApplyDragFrame: () => void;

  private boundOnResizeMove: (ev: PointerEvent) => void;
  private boundOnResizeUp: () => void;
  private boundApplyResizeFrame: () => void;

  constructor(store: RedDokiaStore) {
    this.store = store;

    this.boundApplyDragFrame = () => {
      this.rafId = 0;
      if (!this.dragActive) return;

      const dx = this.dragCurX - this.dragStartX;
      const dy = this.dragCurY - this.dragStartY;
      const containerSize = this.store.containerSize;
      const rawLeft = Math.max(
        0,
        Math.min(
          Math.max(0, containerSize.width - 80),
          this.dragOrigLeft + dx
        )
      );
      const rawTop = Math.max(
        0,
        Math.min(
          Math.max(0, containerSize.height - 40),
          this.dragOrigTop + dy
        )
      );

      if (this.dragAltKey) {
        this.store.floatingSnapGuides = { x: null, y: null };
        this.store.setLayoutState(
          (prev) => ({
            ...prev,
            floatingGroups: (prev.floatingGroups || []).map((fg) =>
              fg.id === this.dragWinId
                ? {
                    ...fg,
                    maximized: false,
                    left: Math.round(rawLeft),
                    top: Math.round(rawTop),
                  }
                : fg
            ),
          }),
          { recordHistory: false }
        );
        return;
      }

      const snap = computeMagneticFloatingSnap({
        rawLeft,
        rawTop,
        width: this.dragWidth,
        height: this.dragHeight,
        containerWidth: containerSize.width,
        containerHeight: containerSize.height,
        otherWindows: this.store.layoutState.floatingGroups || [],
        selfId: this.dragWinId,
        threshold: 8,
      });

      this.store.floatingSnapGuides = { x: snap.snapX, y: snap.snapY };
      this.store.setLayoutState(
        (prev) => ({
          ...prev,
          floatingGroups: (prev.floatingGroups || []).map((fg) =>
            fg.id === this.dragWinId
              ? {
                  ...fg,
                  maximized: false,
                  left: snap.left,
                  top: snap.top,
                }
              : fg
          ),
        }),
        { recordHistory: false }
      );
    };

    this.boundOnDragMove = (ev: PointerEvent) => {
      if (!this.dragActive) return;
      this.dragCurX = ev.clientX;
      this.dragCurY = ev.clientY;
      this.dragAltKey = ev.altKey;
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.boundApplyDragFrame);
      }
    };

    this.boundOnDragUp = () => {
      if (!this.dragActive) return;
      this.dragActive = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      this.store.floatingSnapGuides = { x: null, y: null };
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.boundOnDragMove);
      window.removeEventListener('pointerup', this.boundOnDragUp);
      this.store.notify();
    };

    this.boundApplyResizeFrame = () => {
      this.rafId = 0;
      if (!this.resizeActive) return;
      const dx = this.resizeCurX - this.resizeStartX;
      const dy = this.resizeCurY - this.resizeStartY;
      const dir = this.resizeDir;

      let nextLeft = this.resizeOrigLeft;
      let nextTop = this.resizeOrigTop;
      let nextWidth = this.resizeOrigWidth;
      let nextHeight = this.resizeOrigHeight;

      if (dir.includes('e')) {
        nextWidth = Math.max(
          this.resizeMinW,
          Math.min(this.resizeMaxW, this.resizeOrigWidth + dx)
        );
      }
      if (dir.includes('s')) {
        nextHeight = Math.max(
          this.resizeMinH,
          Math.min(this.resizeMaxH, this.resizeOrigHeight + dy)
        );
      }
      if (dir.includes('w')) {
        const candidateW = Math.max(
          this.resizeMinW,
          Math.min(this.resizeMaxW, this.resizeOrigWidth - dx)
        );
        nextLeft = this.resizeOrigLeft + (this.resizeOrigWidth - candidateW);
        nextWidth = candidateW;
      }
      if (dir.includes('n')) {
        const candidateH = Math.max(
          this.resizeMinH,
          Math.min(this.resizeMaxH, this.resizeOrigHeight - dy)
        );
        nextTop = Math.max(
          0,
          this.resizeOrigTop + (this.resizeOrigHeight - candidateH)
        );
        nextHeight = candidateH;
      }

      this.store.setLayoutState(
        (prev) => ({
          ...prev,
          floatingGroups: (prev.floatingGroups || []).map((fg) =>
            fg.id === this.resizeWinId
              ? {
                  ...fg,
                  maximized: false,
                  collapsed: false,
                  left: Math.round(nextLeft),
                  top: Math.round(nextTop),
                  width: Math.round(nextWidth),
                  height: Math.round(nextHeight),
                }
              : fg
          ),
        }),
        { recordHistory: false }
      );
    };

    this.boundOnResizeMove = (ev: PointerEvent) => {
      if (!this.resizeActive) return;
      this.resizeCurX = ev.clientX;
      this.resizeCurY = ev.clientY;
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.boundApplyResizeFrame);
      }
    };

    this.boundOnResizeUp = () => {
      if (!this.resizeActive) return;
      this.resizeActive = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      document.body.removeAttribute('data-reddokia-dragging');
      window.removeEventListener('pointermove', this.boundOnResizeMove);
      window.removeEventListener('pointerup', this.boundOnResizeUp);
    };
  }

  public bringFloatingWindowToFront(floatingGroupId: string): void {
    this.store.setLayoutState(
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
      },
      { recordHistory: false }
    );
  }

  public handleFloatingHeaderPointerDown(
    e: PointerEvent,
    win: RedDokiaFloatingGroup
  ): void {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, input, .rd-tab')) return;

    e.preventDefault();
    this.bringFloatingWindowToFront(win.id);

    this.dragActive = true;
    this.dragWinId = win.id;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.dragCurX = e.clientX;
    this.dragCurY = e.clientY;
    this.dragOrigLeft = win.left;
    this.dragOrigTop = win.top;
    this.dragWidth = win.width;
    this.dragHeight = win.collapsed ? 32 : win.height;
    this.dragAltKey = e.altKey;

    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.boundOnDragMove);
    window.addEventListener('pointerup', this.boundOnDragUp);
  }

  public handleFloatingResizePointerDown(
    e: PointerEvent,
    win: RedDokiaFloatingGroup,
    dir: FloatingResizeDirection
  ): void {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    this.bringFloatingWindowToFront(win.id);

    const viewsMap = this.store.getViewsMap();
    const activeVid = win.activeViewId || win.views[0];
    const spec = activeVid ? viewsMap.get(activeVid) : undefined;

    this.resizeActive = true;
    this.resizeWinId = win.id;
    this.resizeDir = dir;
    this.resizeStartX = e.clientX;
    this.resizeStartY = e.clientY;
    this.resizeCurX = e.clientX;
    this.resizeCurY = e.clientY;
    this.resizeOrigLeft = win.left;
    this.resizeOrigTop = win.top;
    this.resizeOrigWidth = win.width;
    this.resizeOrigHeight = win.height;
    this.resizeMinW = Math.max(220, spec?.minWidth || 240);
    this.resizeMinH = Math.max(140, (spec?.minHeight || 120) + 32);
    this.resizeMaxW = spec?.maxWidth || 9999;
    this.resizeMaxH = spec?.maxHeight ? spec.maxHeight + 32 : 9999;

    document.body.style.userSelect = 'none';
    document.body.setAttribute('data-reddokia-dragging', 'true');

    window.addEventListener('pointermove', this.boundOnResizeMove);
    window.addEventListener('pointerup', this.boundOnResizeUp);
  }

  public destroy(): void {
    this.boundOnDragUp();
    this.boundOnResizeUp();
  }
}
