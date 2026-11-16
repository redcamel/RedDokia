import type { EdgeSlot, GroupNode } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

/**
 * Vanilla DOM renderer for a left or right peripheral EdgeBar (`.rd-edgebar`).
 *
 * @ko 좌·우 외곽 사이드바 스트라이프 레일(`.rd-edgebar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class EdgeBarDom {
  #side: 'left' | 'right';
  #store: RedDokiaStore;
  #parentEl: HTMLElement;
  #dragManager?: DockDragManager;
  #customIconBridge?: CustomIconBridge;
  #asideEl: HTMLElement | null = null;
  #iconCleanups: Array<() => void> = [];

  constructor(
    side: 'left' | 'right',
    store: RedDokiaStore,
    parentEl: HTMLElement,
    customIconBridge?: CustomIconBridge,
    dragManager?: DockDragManager
  ) {
    this.#side = side;
    this.#store = store;
    this.#parentEl = parentEl;
    this.#customIconBridge = customIconBridge;
    this.#dragManager = dragManager;
  }

  public sync(anchorBefore?: Node | null): void {
    this.#clearIconCleanups();
    const isLeft = this.#side === 'left';
    const { edgeBars, edgeDrawerSlots } = this.#store.layoutState;
    const showSide = isLeft ? edgeBars.left : edgeBars.right;

    const {
      leftTopEdgeBar,
      leftBottomEdgeBar,
      rightTopEdgeBar,
      rightBottomEdgeBar,
      bottomLeftEdgeBar,
      bottomRightEdgeBar,
    } = this.#store.getEdgeGroups();
    const topSlot: EdgeSlot = isLeft ? 'left-top' : 'right-top';
    const bottomSlot: EdgeSlot = isLeft ? 'left-bottom' : 'right-bottom';
    const cornerSlot: EdgeSlot = isLeft ? 'bottom-left' : 'bottom-right';
    const rawTopGroup = isLeft ? leftTopEdgeBar : rightTopEdgeBar;
    const rawBottomGroup = isLeft ? leftBottomEdgeBar : rightBottomEdgeBar;
    const rawCornerGroup = isLeft ? bottomLeftEdgeBar : bottomRightEdgeBar;
    const isTopDrawer = Boolean(edgeDrawerSlots?.[topSlot]);
    const isBottomDrawer = Boolean(edgeDrawerSlots?.[bottomSlot]);
    const isCornerDrawer = Boolean(edgeDrawerSlots?.[cornerSlot]);

    // When the side EdgeBar is enabled (JetBrains / VS Code style), keep the rail persistently visible
    // whether expanded or collapsed so clicking icons toggles the tool window without layout shift.
    // When disabled (pure grid mode), only surface a slot if it is collapsed (e.g. via snap: true) or a drawer.
    const topGroup =
      showSide || isTopDrawer || rawTopGroup?.collapsed ? rawTopGroup : null;
    const bottomGroup =
      showSide || isBottomDrawer || rawBottomGroup?.collapsed
        ? rawBottomGroup
        : null;
    const cornerGroup =
      showSide || isCornerDrawer || rawCornerGroup?.collapsed
        ? rawCornerGroup
        : null;

    const hasTopViews = Boolean(topGroup && topGroup.views.length > 0);
    const hasBottomViews = Boolean(bottomGroup && bottomGroup.views.length > 0);
    const hasCornerViews = Boolean(cornerGroup && cornerGroup.views.length > 0);

    if (!hasTopViews && !hasBottomViews && !hasCornerViews) {
      if (this.#asideEl) {
        this.#asideEl.remove();
        this.#asideEl = null;
      }
      return;
    }

    if (!this.#asideEl) {
      this.#asideEl = document.createElement('aside');
      this.#asideEl.className = `rd-edgebar ${
        isLeft ? 'rd-edgebar--left' : 'rd-edgebar--right'
      }`;
      if (anchorBefore) {
        this.#parentEl.insertBefore(this.#asideEl, anchorBefore);
      } else {
        this.#parentEl.appendChild(this.#asideEl);
      }
    }

    this.#asideEl.innerHTML = '';

    this.#asideEl.appendChild(this.#renderSlotBucket(topSlot, topGroup, 'top'));
    if (hasTopViews && hasBottomViews) {
      const sep = document.createElement('div');
      sep.className = 'rd-edgebar__sep';
      this.#asideEl.appendChild(sep);
    }
    this.#asideEl.appendChild(
      this.#renderSlotBucket(bottomSlot, bottomGroup, 'bottom')
    );
    this.#asideEl.appendChild(
      this.#renderSlotBucket(cornerSlot, cornerGroup, 'corner')
    );
  }

  #renderSlotBucket(
    slot: EdgeSlot,
    groupNode: GroupNode | null,
    bucketKind: 'top' | 'bottom' | 'corner'
  ): HTMLDivElement {
    const isLeft = this.#side === 'left';
    const bucket = document.createElement('div');
    bucket.className = `rd-edgebar__bucket${
      bucketKind === 'bottom'
        ? ' rd-edgebar__bucket--bottom'
        : bucketKind === 'corner'
          ? ' rd-edgebar__bucket--corner'
          : ''
    }`;
    bucket.setAttribute('data-edge-slot', slot);

    const viewsMap = this.#store.getViewsMap();
    const isDrawerSlot = Boolean(
      this.#store.layoutState.edgeDrawerSlots?.[slot]
    );

    if (groupNode && groupNode.views.length > 0) {
      const { id: groupId, views, collapsed, activeViewId } = groupNode;
      for (let i = 0; i < views.length; i++) {
        const vid = views[i];
        const v = viewsMap.get(vid);
        if (!v) continue;

        const { title, icon, dirty, badge } = v;
        const isActive = !collapsed && activeViewId === vid;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', title || vid);
        btn.setAttribute('aria-expanded', String(isActive));
        btn.setAttribute('data-edge-slot', slot);
        btn.setAttribute('data-edge-view-id', vid);
        btn.className = `rd-edgebar__btn${
          isActive ? ' rd-edgebar__btn--active' : ''
        }${isDrawerSlot ? ' rd-edgebar__btn--drawer' : ''}`;
        btn.title = `${title || vid}${isDrawerSlot ? ' (Drawer)' : ''}`;

        if (isActive) {
          const ind = document.createElement('span');
          ind.className = `rd-edgebar__indicator ${
            isLeft
              ? 'rd-edgebar__indicator--left'
              : 'rd-edgebar__indicator--right'
          }${isDrawerSlot ? ' rd-edgebar__indicator--drawer' : ''}`;
          btn.appendChild(ind);
        } else if (isDrawerSlot) {
          const dot = document.createElement('span');
          dot.className = 'rd-edgebar__drawer-dot';
          btn.appendChild(dot);
        }

        const iconCleanup = renderIconIntoDom(
          btn,
          icon || 'AppWindow',
          'rd-icon-md',
          this.#customIconBridge
        );
        if (iconCleanup) this.#iconCleanups.push(iconCleanup);

        if (dirty) {
          const dirtyDot = document.createElement('span');
          dirtyDot.className = 'rd-edgebar__dirty-dot';
          btn.appendChild(dirtyDot);
        }

        if (badge !== undefined && badge !== '') {
          const badgeSpan = document.createElement('span');
          badgeSpan.className = 'rd-edgebar__badge';
          badgeSpan.textContent = String(badge);
          btn.appendChild(badgeSpan);
        }

        btn.ondragstart = (e) => e.preventDefault();
        btn.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 || !this.#dragManager) return;
          this.#dragManager.startDockDragSession(e, 'edge-item', vid, groupId);
        });
        btn.addEventListener('click', () => {
          if (this.#dragManager?.consumeClickSuppression()) return;
          this.#store.activateTabInEdgeSlot(slot, vid);
        });
        bucket.appendChild(btn);
      }
    }

    return bucket;
  }

  #clearIconCleanups(): void {
    for (let i = 0; i < this.#iconCleanups.length; i++) {
      this.#iconCleanups[i]();
    }
    this.#iconCleanups.length = 0;
  }

  public destroy(): void {
    this.#clearIconCleanups();
    if (this.#asideEl) {
      this.#asideEl.remove();
      this.#asideEl = null;
    }
  }
}
