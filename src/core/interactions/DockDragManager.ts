import {
  createDockHitTargetBuffer,
  hitTestDockTarget,
} from '../hitTester';
import { applyTabDragEdgeAutoScroll } from '../tabScrollErgonomics';
import {
  closeViewByIdInTree,
  dockGroupToRootEdgeInTree,
  dockGroupToTargetInTree,
  dockViewToEdgeSlotInTree,
  dockViewToRootEdgeInTree,
  dockViewToTargetInTree,
  reorderGroupViewInTree,
  swapGroupsInTree,
} from '../treeOps';
import type { DockHitTarget, EdgeSlot } from '../types';
import {
  findGroupByIdInTree,
  type RedDokiaStore,
} from '../RedDokiaStore';
import { normalizeFloatingZOrders } from './floatingUtils';

export interface ActiveDragSessionState {
  mode: 'tab' | 'group' | 'edge-item';
  viewId: string;
  sourceGroupId: string;
  cursorX: number;
  cursorY: number;
  hitTarget: DockHitTarget | null;
  pinLeft?: number;
  pinTop?: number;
  pinHorizontal?: boolean;
  pinSpan?: number;
}

/**
 * Pure TypeScript 120fps tab and group drag-and-dock session manager.
 *
 * @ko 탭 및 그룹 헤더의 드래그 앤 도킹 세션(6px 임계값, 자동 스크롤, 5-Zone 컴퍼스, 루트 외곽 도킹, Alt 플로팅 분리, Esc 취소)을 처리하는 순수 TypeScript 매니저입니다.
 */
export class DockDragManager {
  private store: RedDokiaStore;
  private getRootElement: () => HTMLElement | null;
  private getGridElement: () => HTMLElement | null;
  private onDragSessionChange: () => void;

  public dragSession: ActiveDragSessionState | null = null;
  private hitBuffer: DockHitTarget = createDockHitTargetBuffer();
  private rafId = 0;

  private isPending = false;
  private isDragging = false;
  private suppressNextClick = false;
  private mode: 'tab' | 'group' | 'edge-item' = 'tab';
  private viewId = '';
  private sourceGroupId = '';
  private startX = 0;
  private startY = 0;
  private curX = 0;
  private curY = 0;
  private altKey = false;

  private boundOnMove: (ev: PointerEvent) => void;
  private boundOnUp: () => void;
  private boundOnKeyDown: (ev: KeyboardEvent) => void;
  private boundApplyFrame: () => void;

  constructor(
    store: RedDokiaStore,
    getRootElement: () => HTMLElement | null,
    getGridElement: () => HTMLElement | null,
    onDragSessionChange: () => void
  ) {
    this.store = store;
    this.getRootElement = getRootElement;
    this.getGridElement = getGridElement;
    this.onDragSessionChange = onDragSessionChange;

    this.boundApplyFrame = () => {
      this.rafId = 0;
      if (!this.isDragging) return;
      this.updateDragFrame();
    };

    this.boundOnMove = (ev: PointerEvent) => {
      if (!this.isPending && !this.isDragging) return;
      this.curX = ev.clientX;
      this.curY = ev.clientY;
      this.altKey = ev.altKey;

      if (!this.isDragging) {
        const dist = Math.hypot(
          this.curX - this.startX,
          this.curY - this.startY
        );
        if (dist < 6) return;
        this.isDragging = true;
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
        document.body.setAttribute('data-reddokia-dragging', 'true');
      }

      if (!this.rafId) {
        this.rafId = requestAnimationFrame(this.boundApplyFrame);
      }
    };

    this.boundOnUp = () => {
      this.finishDrag(false);
    };

    this.boundOnKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        this.finishDrag(true);
      }
    };
  }

  public consumeClickSuppression(): boolean {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return true;
    }
    return false;
  }

  public startDockDragSession(
    e: PointerEvent,
    mode: 'tab' | 'group' | 'edge-item',
    viewId: string,
    sourceGroupId: string
  ): void {
    if (e.button !== 0) return;

    this.suppressNextClick = false;
    this.isPending = true;
    this.isDragging = false;
    this.mode = mode;
    this.viewId = viewId;
    this.sourceGroupId = sourceGroupId;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.curX = e.clientX;
    this.curY = e.clientY;
    this.altKey = e.altKey;

    window.addEventListener('pointermove', this.boundOnMove);
    window.addEventListener('pointerup', this.boundOnUp);
    window.addEventListener('keydown', this.boundOnKeyDown);
  }

  private updateDragFrame(): void {
    const gridEl = this.getGridElement();
    const rootEl = this.getRootElement();
    if (!gridEl || !rootEl) return;

    const rootBounds = rootEl.getBoundingClientRect();
    const gridBounds = gridEl.getBoundingClientRect();
    const localX = this.curX - gridBounds.left;
    const localY = this.curY - gridBounds.top;
    const geometry = this.store.solveGeometry();

    let edgeHoverSlot: EdgeSlot | null = null;
    let edgeInsertIndex: number | undefined;
    let pinLeft: number | undefined;
    let pinTop: number | undefined;
    let pinHorizontal = false;
    let pinSpan: number | undefined;

    if (this.mode === 'edge-item') {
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
          this.curX >= r.left - 8 &&
          this.curX <= r.right + 8 &&
          this.curY >= r.top &&
          this.curY <= r.bottom
        ) {
          hoveredSide = 'left';
          hoveredBarEl = leftBar;
        }
      }
      if (!hoveredSide && rightBar) {
        const r = rightBar.getBoundingClientRect();
        if (
          this.curX >= r.left - 8 &&
          this.curX <= r.right + 8 &&
          this.curY >= r.top &&
          this.curY <= r.bottom
        ) {
          hoveredSide = 'right';
          hoveredBarEl = rightBar;
        }
      }
      if (!hoveredSide) {
        if (
          localX <= 24 &&
          localY >= 0 &&
          localY <= this.store.containerSize.height
        ) {
          hoveredSide = 'left';
        } else if (
          localX >= this.store.containerSize.width - 24 &&
          localY >= 0 &&
          localY <= this.store.containerSize.height
        ) {
          hoveredSide = 'right';
        }
      }

      if (hoveredSide) {
        const topSlot: EdgeSlot =
          hoveredSide === 'left' ? 'left-top' : 'right-top';
        const bottomSlot: EdgeSlot =
          hoveredSide === 'left' ? 'left-bottom' : 'right-bottom';

        if (hoveredBarEl) {
          const barRect = hoveredBarEl.getBoundingClientRect();
          const topBucket = hoveredBarEl.querySelector(
            `[data-edge-slot="${topSlot}"]`
          ) as HTMLElement | null;
          const bottomBucket = hoveredBarEl.querySelector(
            `[data-edge-slot="${bottomSlot}"]`
          ) as HTMLElement | null;
          const topBtns = topBucket
            ? topBucket.querySelectorAll('[data-edge-view-id]')
            : null;
          const bottomBtns = bottomBucket
            ? bottomBucket.querySelectorAll('[data-edge-view-id]')
            : null;

          const lastTopBtnBottom =
            topBtns && topBtns.length > 0
              ? topBtns[topBtns.length - 1].getBoundingClientRect().bottom
              : barRect.top;
          const firstBottomBtnTop =
            bottomBtns && bottomBtns.length > 0
              ? bottomBtns[0].getBoundingClientRect().top
              : barRect.bottom;

          const useBottom =
            Boolean(
              bottomBtns &&
                bottomBtns.length > 0 &&
                this.curY >= firstBottomBtnTop - 16
            ) ||
            this.curY >=
              Math.max(
                lastTopBtnBottom + 16,
                barRect.top + barRect.height * 0.6
              );

          edgeHoverSlot = useBottom ? bottomSlot : topSlot;
          const targetBtns = useBottom ? bottomBtns : topBtns;
          pinHorizontal = true;
          pinLeft = barRect.left - rootBounds.left + 5;
          pinSpan = Math.max(16, barRect.width - 10);

          if (targetBtns && targetBtns.length > 0) {
            let idx = targetBtns.length;
            for (let i = 0; i < targetBtns.length; i++) {
              const bRect = targetBtns[i].getBoundingClientRect();
              const midY = bRect.top + bRect.height * 0.5;
              if (this.curY < midY) {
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
              (useBottom ? barRect.bottom - 18 : barRect.top + 18) -
              rootBounds.top;
          }
        } else {
          edgeHoverSlot =
            localY < this.store.containerSize.height * 0.5
              ? topSlot
              : bottomSlot;
          edgeInsertIndex = 0;
        }
      }
    }

    const hitTarget = hitTestDockTarget(
      localX,
      localY,
      this.store.containerSize.width,
      this.store.containerSize.height,
      geometry.groupRects,
      edgeHoverSlot,
      this.hitBuffer,
      this.store.layoutState.floatingGroups || [],
      this.sourceGroupId,
      this.mode === 'group',
      this.altKey,
      this.mode === 'edge-item'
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
          applyTabDragEdgeAutoScroll(tabListEl, this.curX);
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
          if (this.curX < midX) {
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

    this.dragSession = {
      mode: this.mode,
      viewId: this.viewId,
      sourceGroupId: this.sourceGroupId,
      cursorX: this.curX,
      cursorY: this.curY,
      hitTarget,
      pinLeft,
      pinTop,
      pinHorizontal,
      pinSpan,
    };
    this.onDragSessionChange();
  }

  private finishDrag(cancelled: boolean): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    window.removeEventListener('pointermove', this.boundOnMove);
    window.removeEventListener('pointerup', this.boundOnUp);
    window.removeEventListener('keydown', this.boundOnKeyDown);

    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    document.body.removeAttribute('data-reddokia-dragging');

    const wasDragging = this.isDragging;
    const session = this.dragSession;
    this.isPending = false;
    this.isDragging = false;
    this.dragSession = null;
    if (wasDragging) {
      this.suppressNextClick = true;
    }

    if (!wasDragging || cancelled || !session?.hitTarget) {
      this.onDragSessionChange();
      return;
    }

    const hit = session.hitTarget;
    const mode = session.mode;
    const viewId = session.viewId;
    const sourceGroupId = session.sourceGroupId;
    const localeStrings = this.store.getLocaleStrings();

    if (mode === 'group') {
      if (
        (hit.kind === 'group-zone' || hit.kind === 'tab-bar') &&
        hit.groupId &&
        hit.groupId !== sourceGroupId
      ) {
        if (hit.kind === 'tab-bar' || hit.zone === 'center') {
          this.store.setLayoutState((prev) => ({
            ...prev,
            activeGroupId: hit.groupId!,
            rootGrid: swapGroupsInTree(
              prev.rootGrid,
              sourceGroupId,
              hit.groupId!
            ),
          }));
          this.store.triggerToast(localeStrings.toastGroupSwapped);
        } else if (hit.zone) {
          this.store.setLayoutState((prev) => {
            const docked = dockGroupToTargetInTree(
              prev.rootGrid,
              sourceGroupId,
              hit.groupId!,
              hit.zone!,
              this.store.getFallbackTreeFactory()
            );
            return {
              ...prev,
              activeGroupId: docked.activeGroupId,
              rootGrid: docked.rootGrid,
            };
          });
          this.store.triggerToast(
            `${localeStrings.toastGroupMovedSplit || '그룹 분할 이동:'} ${hit.zone.toUpperCase()}`
          );
        }
      } else if (hit.kind === 'root-zone' && hit.zone && hit.zone !== 'center') {
        const rootZone = hit.zone as 'left' | 'right' | 'top' | 'bottom';
        this.store.setLayoutState((prev) => {
          const docked = dockGroupToRootEdgeInTree(
            prev.rootGrid,
            sourceGroupId,
            rootZone,
            this.store.getFallbackTreeFactory()
          );
          return {
            ...prev,
            activeGroupId: docked.activeGroupId,
            rootGrid: docked.rootGrid,
          };
        });
        this.store.triggerToast(
          `${localeStrings.toastGroupMovedRootEdge || '최외곽 루트 그룹 분할:'} ${rootZone.toUpperCase()}`
        );
      } else if (hit.kind === 'tear-off-float') {
        this.store.floatGroup(sourceGroupId, hit.previewRect);
      }
      this.onDragSessionChange();
      return;
    }

    // Tab drag commit
    if (hit.kind === 'edge-slot' && hit.edgeSlot) {
      this.store.setLayoutState((prev) => {
        const nextFloats = (prev.floatingGroups || [])
          .map((fg) =>
            fg.views.includes(viewId)
              ? {
                  ...fg,
                  views: fg.views.filter((v) => v !== viewId),
                  activeViewId:
                    fg.activeViewId === viewId
                      ? fg.views.find((v) => v !== viewId) || null
                      : fg.activeViewId,
                }
              : fg
          )
          .filter((fg) => fg.views.length > 0);
        const docked = dockViewToEdgeSlotInTree(
          prev.rootGrid,
          viewId,
          hit.edgeSlot!,
          this.store.getFallbackTreeFactory(),
          hit.tabInsertIndex
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId || prev.activeGroupId,
          rootGrid: docked.rootGrid,
          floatingGroups: nextFloats,
        };
      });
      this.store.triggerToast(
        `${localeStrings.toastTabDockedEdge || '도킹 완료:'} ${hit.edgeSlot}`
      );
    } else if (hit.kind === 'root-zone' && hit.zone && hit.zone !== 'center') {
      const rootZone = hit.zone as 'left' | 'right' | 'top' | 'bottom';
      const spec = this.store.getViewsMap().get(viewId);
      this.store.setLayoutState((prev) => {
        const nextFloats = (prev.floatingGroups || [])
          .map((fg) =>
            fg.views.includes(viewId)
              ? {
                  ...fg,
                  views: fg.views.filter((v) => v !== viewId),
                  activeViewId:
                    fg.activeViewId === viewId
                      ? fg.views.find((v) => v !== viewId) || null
                      : fg.activeViewId,
                }
              : fg
          )
          .filter((fg) => fg.views.length > 0);
        const docked = dockViewToRootEdgeInTree(
          prev.rootGrid,
          viewId,
          rootZone,
          spec?.defaultRole || 'document',
          this.store.getFallbackTreeFactory()
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId,
          rootGrid: docked.rootGrid,
          floatingGroups: nextFloats,
        };
      });
      this.store.triggerToast(
        `${localeStrings.toastTabDockedRootEdge || '루트 외곽 분할 도킹:'} ${rootZone.toUpperCase()}`
      );
    } else if (
      (hit.kind === 'floating-group' ||
        (hit.kind === 'tab-bar' &&
          (this.store.layoutState.floatingGroups || []).some(
            (fg) => fg.id === hit.groupId
          ))) &&
      hit.groupId
    ) {
      this.store.setLayoutState((prev) => {
        const nextTree = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          this.store.getFallbackTreeFactory(),
          this.store.mruViewIds
        );
        const nextFloats = (prev.floatingGroups || [])
          .map((fg) => {
            if (fg.id === hit.groupId) {
              const without = fg.views.filter((v) => v !== viewId);
              const nextViews = [...without];
              const insertAt =
                hit.tabInsertIndex !== null
                  ? Math.min(hit.tabInsertIndex, nextViews.length)
                  : nextViews.length;
              nextViews.splice(insertAt, 0, viewId);
              return {
                ...fg,
                views: nextViews,
                activeViewId: viewId,
                collapsed: false,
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
          activeGroupId: hit.groupId!,
          rootGrid: nextTree,
          floatingGroups: normalizeFloatingZOrders(nextFloats, hit.groupId!),
        };
      });
      this.store.triggerToast(
        localeStrings.toastTabMergedFloating || '플로팅 창 탭 병합 완료'
      );
    } else if (hit.kind === 'tear-off-float') {
      this.store.floatView(viewId, hit.previewRect);
    } else if (
      (hit.kind === 'tab-bar' || hit.kind === 'group-zone') &&
      hit.groupId
    ) {
      const targetGroup = findGroupByIdInTree(
        this.store.layoutState.rootGrid,
        hit.groupId
      );
      if (!targetGroup?.locked) {
        const zone = hit.zone || 'center';
        if (
          sourceGroupId === hit.groupId &&
          zone !== 'center' &&
          targetGroup &&
          targetGroup.views.length <= 1
        ) {
          this.store.splitGroupWithOptionalDuplicate(
            sourceGroupId,
            viewId,
            zone
          );
        } else {
          const spec = this.store.getViewsMap().get(viewId);
          this.store.setLayoutState((prev) => {
            const nextFloats = (prev.floatingGroups || [])
              .map((fg) =>
                fg.views.includes(viewId)
                  ? {
                      ...fg,
                      views: fg.views.filter((v) => v !== viewId),
                      activeViewId:
                        fg.activeViewId === viewId
                          ? fg.views.find((v) => v !== viewId) || null
                          : fg.activeViewId,
                    }
                  : fg
              )
              .filter((fg) => fg.views.length > 0);

            if (hit.kind === 'tab-bar' || zone === 'center') {
              const reordered = reorderGroupViewInTree(
                prev.rootGrid,
                hit.groupId!,
                viewId,
                hit.tabInsertIndex ?? 999,
                this.store.getFallbackTreeFactory(),
                this.store.getPinnedViewIdsSet()
              );
              return {
                ...prev,
                activeGroupId: hit.groupId!,
                rootGrid: reordered,
                floatingGroups: nextFloats,
              };
            }

            const docked = dockViewToTargetInTree(
              prev.rootGrid,
              viewId,
              hit.groupId!,
              zone,
              spec?.defaultRole || 'document',
              this.store.getFallbackTreeFactory()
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

    this.onDragSessionChange();
  }

  public destroy(): void {
    this.finishDrag(true);
  }
}
