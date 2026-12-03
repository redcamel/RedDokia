import {
  createDockHitTargetBuffer,
  hitTestDockTarget,
} from '../hitTester';
import { applyTabDragEdgeAutoScroll } from '../tabScrollErgonomics';
import {
  closeViewByIdInTree,
  dockViewToEdgeSlotInTree,
  dockViewToRootEdgeInTree,
  dockViewToTargetInTree,
  reorderGroupViewInTree,
} from '../treeOps';
import type {
  DockHitTarget,
  RedDokiaEdgeSlot,
  RedDokiaExternalDragOptions,
  RedDokiaSolvedGeometry,
} from '../types';
import {
  findGroupByIdInTree,
  type RedDokiaStore,
} from '../RedDokiaStore';
import {
  normalizeFloatingZOrders,
  removeViewFromFloatingGroups,
} from './floatingUtils';

/**
 * Live drag-and-dock session snapshot shared between `DockDragManager` and `DockOverlaysDom`.
 *
 * @ko `DockDragManager`와 `DockOverlaysDom` 간에 공유되는 활성 드래그 앤 도킹 세션 상태입니다.
 */
export interface ActiveDragSessionState {
  mode: 'tab' | 'edge-item';
  viewId: string;
  sourceGroupId: string;
  ghostTitle?: string;
  hideGhost?: boolean;
  cursorX: number;
  cursorY: number;
  hitTarget: DockHitTarget | null;
  pinLeft?: number;
  pinTop?: number;
  pinHorizontal?: boolean;
  pinSpan?: number;
}

/**
 * Pure TypeScript 120fps tab and EdgeBar item drag-and-dock session manager.
 *
 * @ko 탭 및 에지바 아이템의 드래그 앤 도킹 세션(6px 임계값, 자동 스크롤, 루트 외곽 도킹, Alt 플로팅 분리, Esc 취소)을 처리하는 순수 TypeScript 매니저입니다.
 */
export class DockDragManager {
  #store: RedDokiaStore;
  #getRootElement: () => HTMLElement | null;
  #getGridElement: () => HTMLElement | null;
  #onDragSessionChange: (geometry?: RedDokiaSolvedGeometry) => void;

  // Reusable session and hit-test buffers to avoid per-frame allocations during drag
  #dragSession: ActiveDragSessionState | null = null;
  #pointerSessionBuffer: ActiveDragSessionState = {
    mode: 'tab',
    viewId: '',
    sourceGroupId: '',
    cursorX: 0,
    cursorY: 0,
    hitTarget: null,
  };
  #nativeSessionBuffer: ActiveDragSessionState = {
    mode: 'tab',
    viewId: '',
    sourceGroupId: '',
    hideGhost: true,
    cursorX: 0,
    cursorY: 0,
    hitTarget: null,
  };
  #hitBuffer: DockHitTarget = createDockHitTargetBuffer();
  #rafId = 0;

  public get dragSession(): ActiveDragSessionState | null {
    return this.#dragSession;
  }

  #isPending = false;
  #isDragging = false;
  #suppressNextClick = false;
  #mode: 'tab' | 'edge-item' = 'tab';
  #viewId = '';
  #sourceGroupId = '';
  #externalDragOptions: RedDokiaExternalDragOptions | null = null;
  #startX = 0;
  #startY = 0;
  #curX = 0;
  #curY = 0;
  #altKey = false;

  #boundOnMove: (ev: PointerEvent) => void;
  #boundOnUp: () => void;
  #boundOnCancel: () => void;
  #boundOnKeyDown: (ev: KeyboardEvent) => void;
  #boundApplyFrame: () => void;

  constructor(
    store: RedDokiaStore,
    getRootElement: () => HTMLElement | null,
    getGridElement: () => HTMLElement | null,
    onDragSessionChange: (geometry?: RedDokiaSolvedGeometry) => void
  ) {
    this.#store = store;
    this.#getRootElement = getRootElement;
    this.#getGridElement = getGridElement;
    this.#onDragSessionChange = onDragSessionChange;

    this.#boundApplyFrame = () => {
      this.#rafId = 0;
      if (!this.#isDragging) return;
      this.#updateDragFrame();
    };

    this.#boundOnMove = (ev: PointerEvent) => {
      if (!this.#isPending && !this.#isDragging) return;
      const { clientX, clientY, altKey } = ev;
      this.#curX = clientX;
      this.#curY = clientY;
      this.#altKey = altKey;

      if (!this.#isDragging) {
        const dist = Math.hypot(
          this.#curX - this.#startX,
          this.#curY - this.#startY
        );
        if (dist < 6) return;
        this.#isDragging = true;
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }

      if (!this.#rafId) {
        this.#rafId = requestAnimationFrame(this.#boundApplyFrame);
      }
    };

    this.#boundOnUp = () => {
      this.#finishDrag(false);
    };

    this.#boundOnCancel = () => {
      this.#finishDrag(true);
    };

    this.#boundOnKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        this.#finishDrag(true);
      }
    };
  }

  public consumeClickSuppression(): boolean {
    if (this.#suppressNextClick) {
      this.#suppressNextClick = false;
      return true;
    }
    return false;
  }

  public startDockDragSession(
    e: { clientX: number; clientY: number; button?: number; altKey?: boolean },
    mode: 'tab' | 'edge-item',
    viewId: string,
    sourceGroupId: string
  ): void {
    if (e.button !== undefined && e.button !== 0) return;

    const { clientX, clientY, altKey } = e;
    this.#suppressNextClick = false;
    this.#isPending = true;
    this.#isDragging = false;
    this.#mode = mode;
    this.#viewId = viewId;
    this.#sourceGroupId = sourceGroupId;
    this.#externalDragOptions = null;
    this.#startX = clientX;
    this.#startY = clientY;
    this.#curX = clientX;
    this.#curY = clientY;
    this.#altKey = Boolean(altKey);

    window.addEventListener('pointermove', this.#boundOnMove);
    window.addEventListener('pointerup', this.#boundOnUp);
    window.addEventListener('pointercancel', this.#boundOnCancel);
    window.addEventListener('keydown', this.#boundOnKeyDown);
  }

  public startExternalDragSession(
    e: { clientX: number; clientY: number; button?: number; altKey?: boolean },
    options: RedDokiaExternalDragOptions
  ): void {
    if (!options?.viewId) return;
    this.startDockDragSession(e, 'tab', options.viewId, '');
    this.#externalDragOptions = options;
  }

  public handleNativeDragOver(ev: DragEvent): void {
    if (this.#isDragging || !this.#store.options.onExternalNativeDrop) return;
    const gridEl = this.#getGridElement();
    if (!gridEl) return;

    ev.preventDefault();
    try {
      if (ev.dataTransfer) {
        ev.dataTransfer.dropEffect = 'copy';
      }
    } catch {
      // Ignore read-only DataTransfer in synthetic events
    }

    const gridBounds = gridEl.getBoundingClientRect();
    const localX = ev.clientX - gridBounds.left;
    const localY = ev.clientY - gridBounds.top;
    const geometry = this.#store.solveGeometry();
    const { width: containerW, height: containerH } = this.#store.containerSize;

    const hitTarget = hitTestDockTarget(
      localX,
      localY,
      containerW,
      containerH,
      geometry.groupRects,
      null,
      this.#hitBuffer,
      this.#store.layoutState.floatingGroups || [],
      '',
      false,
      false
    );

    const buf = this.#nativeSessionBuffer;
    buf.cursorX = ev.clientX;
    buf.cursorY = ev.clientY;
    buf.hitTarget = hitTarget;
    buf.pinLeft = undefined;
    buf.pinTop = undefined;
    buf.pinHorizontal = false;
    buf.pinSpan = undefined;
    this.#dragSession = buf;
    this.#onDragSessionChange(geometry);
  }

  public handleNativeDragLeave(ev: DragEvent): void {
    if (this.#dragSession !== this.#nativeSessionBuffer) return;
    const gridEl = this.#getGridElement();
    const related = ev.relatedTarget as Node | null;
    if (gridEl && related && gridEl.contains(related)) return;
    this.#dragSession = null;
    this.#onDragSessionChange();
  }

  public handleNativeDrop(ev: DragEvent): void {
    const handler = this.#store.options.onExternalNativeDrop;
    if (this.#isDragging || !handler) return;
    const gridEl = this.#getGridElement();
    if (!gridEl) return;

    ev.preventDefault();

    const gridBounds = gridEl.getBoundingClientRect();
    const localX = ev.clientX - gridBounds.left;
    const localY = ev.clientY - gridBounds.top;
    const geometry = this.#store.solveGeometry();
    const { width: containerW, height: containerH } = this.#store.containerSize;

    const hitTarget = hitTestDockTarget(
      localX,
      localY,
      containerW,
      containerH,
      geometry.groupRects,
      null,
      this.#hitBuffer,
      this.#store.layoutState.floatingGroups || [],
      '',
      false,
      false
    );

    // Snapshot mutable #hitBuffer before clearing session and invoking user callback
    const hitSnapshot: DockHitTarget = {
      kind: hitTarget.kind,
      groupId: hitTarget.groupId,
      zone: hitTarget.zone,
      edgeSlot: hitTarget.edgeSlot,
      tabInsertIndex: hitTarget.tabInsertIndex,
      previewRect: { ...hitTarget.previewRect },
    };

    if (this.#dragSession === this.#nativeSessionBuffer) {
      this.#dragSession = null;
      this.#onDragSessionChange();
    }

    const files = ev.dataTransfer?.files
      ? Array.from(ev.dataTransfer.files)
      : [];
    const result = handler({
      event: ev,
      dataTransfer: ev.dataTransfer,
      files,
      targetGroupId: hitSnapshot.groupId || null,
      zone: hitSnapshot.zone || 'center',
      clientX: ev.clientX,
      clientY: ev.clientY,
      controller: this.#store.controller,
    });

    if (!result) return;
    const items = Array.isArray(result) ? result : [result];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item?.viewId) continue;
      this.#store.prepareExternalViewPatch(item);
      if (hitSnapshot.kind === 'none') {
        this.#store.controller.openView(item.viewId, {
          templateId: item.templateId,
          title: item.title,
          icon: item.icon,
          params: item.params,
        });
      } else {
        this.#commitHitTarget(hitSnapshot, item.viewId, '');
      }
    }
  }

  #updateDragFrame(): void {
    const gridEl = this.#getGridElement();
    const rootEl = this.#getRootElement();
    if (!gridEl || !rootEl) return;

    const rootBounds = rootEl.getBoundingClientRect();
    const gridBounds = gridEl.getBoundingClientRect();
    const localX = this.#curX - gridBounds.left;
    const localY = this.#curY - gridBounds.top;
    const geometry = this.#store.solveGeometry();
    const { width: containerW, height: containerH } = this.#store.containerSize;

    let edgeHoverSlot: RedDokiaEdgeSlot | null = null;
    let edgeInsertIndex: number | undefined;
    let pinLeft: number | undefined;
    let pinTop: number | undefined;
    let pinHorizontal = false;
    let pinSpan: number | undefined;

    if (this.#mode === 'edge-item') {
      const leftBar = rootEl.querySelector(
        '.rd-edgebar--left'
      ) as HTMLElement | null;
      const rightBar = rootEl.querySelector(
        '.rd-edgebar--right'
      ) as HTMLElement | null;
      let hoveredSide: 'left' | 'right' | null = null;
      let hoveredBarEl: HTMLElement | null = null;

      if (leftBar) {
        const r = leftBar.getBoundingClientRect();
        if (
          this.#curX >= r.left - 8 &&
          this.#curX <= r.right + 8 &&
          this.#curY >= r.top &&
          this.#curY <= r.bottom
        ) {
          hoveredSide = 'left';
          hoveredBarEl = leftBar;
        }
      }
      if (!hoveredSide && rightBar) {
        const r = rightBar.getBoundingClientRect();
        if (
          this.#curX >= r.left - 8 &&
          this.#curX <= r.right + 8 &&
          this.#curY >= r.top &&
          this.#curY <= r.bottom
        ) {
          hoveredSide = 'right';
          hoveredBarEl = rightBar;
        }
      }
      if (!hoveredSide) {
        if (localX <= 24 && localY >= 0 && localY <= containerH) {
          hoveredSide = 'left';
        } else if (
          localX >= containerW - 24 &&
          localY >= 0 &&
          localY <= containerH
        ) {
          hoveredSide = 'right';
        }
      }

      if (hoveredSide) {
        const topSlot: RedDokiaEdgeSlot =
          hoveredSide === 'left' ? 'left-top' : 'right-top';
        const bottomSlot: RedDokiaEdgeSlot =
          hoveredSide === 'left' ? 'left-bottom' : 'right-bottom';
        const cornerSlot: RedDokiaEdgeSlot =
          hoveredSide === 'left' ? 'bottom-left' : 'bottom-right';

        if (hoveredBarEl) {
          const barRect = hoveredBarEl.getBoundingClientRect();
          const topBucket = hoveredBarEl.querySelector(
            `[data-edge-slot="${topSlot}"]`
          ) as HTMLElement | null;
          const bottomBucket = hoveredBarEl.querySelector(
            `[data-edge-slot="${bottomSlot}"]`
          ) as HTMLElement | null;
          const cornerBucket = hoveredBarEl.querySelector(
            `[data-edge-slot="${cornerSlot}"]`
          ) as HTMLElement | null;
          const topBtns = topBucket
            ? topBucket.querySelectorAll('[data-edge-view-id]')
            : null;
          const bottomBtns = bottomBucket
            ? bottomBucket.querySelectorAll('[data-edge-view-id]')
            : null;
          const cornerBtns = cornerBucket
            ? cornerBucket.querySelectorAll('[data-edge-view-id]')
            : null;

          const hasTopBtns = Boolean(topBtns && topBtns.length > 0);
          const hasBottomBtns = Boolean(bottomBtns && bottomBtns.length > 0);
          const hasCornerBtns = Boolean(cornerBtns && cornerBtns.length > 0);
          const lastTopBtnBottom = hasTopBtns
            ? topBtns![topBtns!.length - 1].getBoundingClientRect().bottom
            : barRect.top + 8;
          const firstBottomBtnTop = hasBottomBtns
            ? bottomBtns![0].getBoundingClientRect().top
            : lastTopBtnBottom + 20;
          const lastBottomBtnBottom = hasBottomBtns
            ? bottomBtns![bottomBtns!.length - 1].getBoundingClientRect().bottom
            : lastTopBtnBottom;
          const firstCornerBtnTop = hasCornerBtns
            ? cornerBtns![0].getBoundingClientRect().top
            : barRect.bottom - 36;

          const cornerBoundaryY = hasCornerBtns
            ? Math.max(lastBottomBtnBottom + 12, firstCornerBtnTop - 16)
            : Math.max(
                lastBottomBtnBottom + 24,
                barRect.top + barRect.height * 0.7
              );

          const sepBoundaryY =
            hasTopBtns && hasBottomBtns
              ? (lastTopBtnBottom + firstBottomBtnTop) * 0.5
              : hasBottomBtns
                ? firstBottomBtnTop - 8
                : lastTopBtnBottom + 20;

          const useCorner = this.#curY >= cornerBoundaryY;
          const useBottom = !useCorner && this.#curY >= sepBoundaryY;

          edgeHoverSlot = useCorner
            ? cornerSlot
            : useBottom
              ? bottomSlot
              : topSlot;
          const targetBtns = useCorner
            ? cornerBtns
            : useBottom
              ? bottomBtns
              : topBtns;
          pinHorizontal = true;
          pinLeft = barRect.left - rootBounds.left + 5;
          pinSpan = Math.max(16, barRect.width - 10);

          if (targetBtns && targetBtns.length > 0) {
            let idx = targetBtns.length;
            for (let i = 0; i < targetBtns.length; i++) {
              const bRect = targetBtns[i].getBoundingClientRect();
              const midY = bRect.top + bRect.height * 0.5;
              if (this.#curY < midY) {
                idx = i;
                pinTop = bRect.top - rootBounds.top - 2;
                break;
              } else {
                pinTop = bRect.bottom - rootBounds.top + 2;
              }
            }
            edgeInsertIndex = idx;
          } else {
            edgeInsertIndex = 0;
            pinTop =
              (useCorner
                ? barRect.bottom - 18
                : useBottom
                  ? hasTopBtns
                    ? lastTopBtnBottom + 10
                    : barRect.top + 28
                  : barRect.top + 10) - rootBounds.top;
          }
        } else {
          edgeHoverSlot =
            localY >= containerH * 0.7
              ? cornerSlot
              : localY < containerH * 0.35
                ? topSlot
                : bottomSlot;
          edgeInsertIndex = 0;
        }
      }
    }

    const hitTarget = hitTestDockTarget(
      localX,
      localY,
      containerW,
      containerH,
      geometry.groupRects,
      edgeHoverSlot,
      this.#hitBuffer,
      this.#store.layoutState.floatingGroups || [],
      this.#sourceGroupId,
      this.#altKey,
      this.#mode === 'edge-item'
    );

    if (edgeInsertIndex !== undefined && hitTarget.kind === 'edge-slot') {
      hitTarget.tabInsertIndex = edgeInsertIndex;
    }

    if (hitTarget.kind === 'tab-bar' && hitTarget.groupId) {
      const gid = hitTarget.groupId;
      const gRect = geometry.groupRects[gid];
      if (gRect && !gRect.collapsed && !gRect.node.locked) {
        const tabListEl = rootEl.querySelector(
          `[data-tab-list-group="${gid}"]`
        ) as HTMLElement | null;
        if (tabListEl) {
          applyTabDragEdgeAutoScroll(tabListEl, this.#curX);
        }

        const tabEls = rootEl.querySelectorAll(
          `[data-group-id="${gid}"] [data-tab-view-id]`
        );
        let idx = gRect.node.views.length;
        pinTop = gRect.top + 4;
        pinLeft = gRect.left + 8;

        for (let i = 0; i < tabEls.length; i++) {
          const rect = tabEls[i].getBoundingClientRect();
          const midX = rect.left + rect.width / 2;
          if (this.#curX < midX) {
            idx = i;
            pinLeft = rect.left - gridBounds.left;
            break;
          } else {
            pinLeft = rect.right - gridBounds.left;
          }
        }
        hitTarget.tabInsertIndex = idx;
      }
    }

    const buf = this.#pointerSessionBuffer;
    buf.mode = this.#mode;
    buf.viewId = this.#viewId;
    buf.sourceGroupId = this.#sourceGroupId;
    buf.ghostTitle = this.#externalDragOptions?.title;
    buf.hideGhost = false;
    buf.cursorX = this.#curX;
    buf.cursorY = this.#curY;
    buf.hitTarget = hitTarget;
    buf.pinLeft = pinLeft;
    buf.pinTop = pinTop;
    buf.pinHorizontal = pinHorizontal;
    buf.pinSpan = pinSpan;
    this.#dragSession = buf;
    this.#onDragSessionChange(geometry);
  }

  #finishDrag(cancelled: boolean): void {
    if (this.#rafId) {
      cancelAnimationFrame(this.#rafId);
      this.#rafId = 0;
    }
    window.removeEventListener('pointermove', this.#boundOnMove);
    window.removeEventListener('pointerup', this.#boundOnUp);
    window.removeEventListener('pointercancel', this.#boundOnCancel);
    window.removeEventListener('keydown', this.#boundOnKeyDown);

    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    document.body.removeAttribute('data-reddokia-dragging');

    const wasDragging = this.#isDragging;
    const session = this.#dragSession;
    const externalOpts = this.#externalDragOptions;
    this.#isPending = false;
    this.#isDragging = false;
    this.#dragSession = null;
    this.#externalDragOptions = null;
    if (wasDragging) {
      this.#suppressNextClick = true;
    }

    if (!wasDragging || cancelled || !session?.hitTarget || session.hitTarget.kind === 'none') {
      this.#onDragSessionChange();
      return;
    }

    if (externalOpts) {
      this.#store.prepareExternalViewPatch(externalOpts);
    }

    const { hitTarget: hit, viewId, sourceGroupId } = session;
    this.#commitHitTarget(hit, viewId, sourceGroupId);
    this.#onDragSessionChange();
  }

  #commitHitTarget(
    hit: DockHitTarget,
    viewId: string,
    sourceGroupId: string
  ): void {
    const {
      kind,
      groupId: hitGroupId,
      zone: hitZone,
      edgeSlot,
      tabInsertIndex,
      previewRect,
    } = hit;

    if (kind === 'edge-slot' && edgeSlot) {
      this.#store.setLayoutState((prev) => {
        const hostFloat = (prev.floatingGroups || []).find((fg) =>
          fg.views.includes(viewId)
        );
        const nextFloats = removeViewFromFloatingGroups(
          prev.floatingGroups,
          viewId
        );
        const restoreOpts = this.#store.getEdgeSlotRestoreConfig(
          edgeSlot,
          hostFloat?.originEdgeSlot === edgeSlot
            ? hostFloat.originEdgeSize
            : undefined,
          hostFloat?.originEdgeSlot === edgeSlot
            ? hostFloat.originEdgeConstraints
            : undefined
        );
        const docked = dockViewToEdgeSlotInTree(
          prev.rootGrid,
          viewId,
          edgeSlot,
          this.#store.getFallbackTreeFactory(),
          tabInsertIndex,
          restoreOpts
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId || prev.activeGroupId,
          rootGrid: docked.rootGrid,
          floatingGroups: nextFloats,
        };
      });
    } else if (kind === 'root-zone' && hitZone && hitZone !== 'center') {
      const rootZone = hitZone as 'left' | 'right' | 'top' | 'bottom';
      this.#store.setLayoutState((prev) => {
        const nextFloats = removeViewFromFloatingGroups(
          prev.floatingGroups,
          viewId
        );
        const docked = dockViewToRootEdgeInTree(
          prev.rootGrid,
          viewId,
          rootZone,
          this.#store.getFallbackTreeFactory()
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId,
          rootGrid: docked.rootGrid,
          floatingGroups: nextFloats,
        };
      });
    } else if (
      (kind === 'floating-group' ||
        (kind === 'tab-bar' &&
          (this.#store.layoutState.floatingGroups || []).some(
            (fg) => fg.id === hitGroupId
          ))) &&
      hitGroupId
    ) {
      this.#store.setLayoutState((prev) => {
        const nextTree = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          this.#store.getFallbackTreeFactory(),
          this.#store.mruViewIds
        );
        const nextFloats = (prev.floatingGroups || [])
          .map((fg) => {
            if (fg.id === hitGroupId) {
              const without = fg.views.filter((v) => v !== viewId);
              const nextViews = [...without];
              const insertAt =
                tabInsertIndex !== null
                  ? Math.min(tabInsertIndex, nextViews.length)
                  : nextViews.length;
              nextViews.splice(insertAt, 0, viewId);
              return {
                ...fg,
                views: nextViews,
                activeViewId: viewId,
              };
            }
            if (fg.views.includes(viewId)) {
              const rem = fg.views.filter((v) => v !== viewId);
              return {
                ...fg,
                views: rem,
                activeViewId:
                  fg.activeViewId === viewId ? rem[0] || null : fg.activeViewId,
              };
            }
            return fg;
          })
          .filter((fg) => fg.views.length > 0);

        return {
          ...prev,
          activeGroupId: hitGroupId,
          rootGrid: nextTree,
          floatingGroups: normalizeFloatingZOrders(nextFloats, hitGroupId),
        };
      });
    } else if (kind === 'tear-off-float') {
      this.#store.floatView(viewId, {
        left: previewRect.left,
        top: previewRect.top,
      });
    } else if (
      (kind === 'tab-bar' || kind === 'group-zone') &&
      hitGroupId
    ) {
      const targetGroup = findGroupByIdInTree(
        this.#store.layoutState.rootGrid,
        hitGroupId
      );
      if (!targetGroup?.locked) {
        const zone = hitZone || 'center';
        if (
          sourceGroupId === hitGroupId &&
          targetGroup &&
          targetGroup.views.length <= 1
        ) {
          // Single-tab group dropped onto itself is a no-op
        } else {
          this.#store.setLayoutState((prev) => {
            const nextFloats = removeViewFromFloatingGroups(
              prev.floatingGroups,
              viewId
            );

            if (kind === 'tab-bar' || zone === 'center') {
              const reordered = reorderGroupViewInTree(
                prev.rootGrid,
                hitGroupId,
                viewId,
                tabInsertIndex ?? 999,
                this.#store.getFallbackTreeFactory(),
                this.#store.getPinnedViewIdsSet()
              );
              return {
                ...prev,
                activeGroupId: hitGroupId,
                rootGrid: reordered,
                floatingGroups: nextFloats,
              };
            }

            const docked = dockViewToTargetInTree(
              prev.rootGrid,
              viewId,
              hitGroupId,
              zone,
              this.#store.getFallbackTreeFactory()
            );
            return {
              ...prev,
              activeGroupId: docked.activeGroupId,
              rootGrid: docked.rootGrid,
              floatingGroups: nextFloats,
            };
          });
        }
      }
    }
  }

  public destroy(): void {
    this.#finishDrag(true);
  }
}
