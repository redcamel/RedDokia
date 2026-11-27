import type { EdgeGroupsScanResult, RedDokiaEdgeSlot, RedDokiaGroupNode } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

/**
 * Vanilla DOM renderer for a left or right peripheral EdgeBar (`.rd-edgebar`).
 *
 * @ko 좌·우 외곽 EdgeBar 아이콘 레일(`.rd-edgebar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class EdgeBarDom {
  #side: 'left' | 'right';
  #store: RedDokiaStore;
  #parentEl: HTMLElement;
  #dragManager?: DockDragManager;
  #customIconBridge?: CustomIconBridge;
  #asideEl: HTMLElement | null = null;
  #iconCleanups: Array<() => void> = [];
  #lastSignature = '';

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

  public sync(
    anchorBefore?: Node | null,
    precomputedEdgeGroups?: EdgeGroupsScanResult
  ): void {
    const isLeft = this.#side === 'left';
    const { edgeBars } = this.#store.layoutState;
    const showSide = isLeft ? edgeBars.left : edgeBars.right;

    const {
      leftTopEdgeBar,
      leftBottomEdgeBar,
      rightTopEdgeBar,
      rightBottomEdgeBar,
      bottomLeftEdgeBar,
      bottomRightEdgeBar,
    } = precomputedEdgeGroups ?? this.#store.getEdgeGroups();
    const topSlot: RedDokiaEdgeSlot = isLeft ? 'left-top' : 'right-top';
    const bottomSlot: RedDokiaEdgeSlot = isLeft ? 'left-bottom' : 'right-bottom';
    const cornerSlot: RedDokiaEdgeSlot = isLeft ? 'bottom-left' : 'bottom-right';
    const rawTopGroup = isLeft ? leftTopEdgeBar : rightTopEdgeBar;
    const rawBottomGroup = isLeft ? leftBottomEdgeBar : rightBottomEdgeBar;
    const rawCornerGroup = isLeft ? bottomLeftEdgeBar : bottomRightEdgeBar;

    // When the side EdgeBar is enabled (JetBrains / VS Code style), keep the rail persistently visible
    // whether expanded or collapsed so clicking icons toggles the tool window without layout shift.
    // When disabled (pure grid mode), only surface a slot if it is collapsed (e.g. via snap: true).
    const topGroup =
      showSide || rawTopGroup?.collapsed ? rawTopGroup : null;
    const bottomGroup =
      showSide || rawBottomGroup?.collapsed
        ? rawBottomGroup
        : null;
    const cornerGroup =
      showSide || rawCornerGroup?.collapsed
        ? rawCornerGroup
        : null;

    const hasTopViews = Boolean(topGroup && topGroup.views.length > 0);
    const hasBottomViews = Boolean(bottomGroup && bottomGroup.views.length > 0);
    const hasCornerViews = Boolean(cornerGroup && cornerGroup.views.length > 0);

    if (!hasTopViews && !hasBottomViews && !hasCornerViews) {
      if (this.#asideEl) {
        this.#clearIconCleanups();
        this.#asideEl.remove();
        this.#asideEl = null;
      }
      this.#lastSignature = '';
      return;
    }

    const viewsMap = this.#store.getViewsMap();
    const showLabels = Boolean(edgeBars.showLabels);
    const sig = this.#buildSignature(
      showSide,
      showLabels,
      topGroup,
      bottomGroup,
      cornerGroup,
      viewsMap
    );
    if (this.#asideEl && sig === this.#lastSignature && !this.#customIconBridge) {
      return;
    }
    this.#lastSignature = sig;
    this.#clearIconCleanups();

    if (!this.#asideEl) {
      this.#asideEl = document.createElement('aside');
      if (anchorBefore) {
        this.#parentEl.insertBefore(this.#asideEl, anchorBefore);
      } else {
        this.#parentEl.appendChild(this.#asideEl);
      }
    }
    this.#asideEl.className = `rd-edgebar ${
      isLeft ? 'rd-edgebar--left' : 'rd-edgebar--right'
    }${showLabels ? ' rd-edgebar--labeled' : ''}`;

    this.#asideEl.innerHTML = '';

    this.#asideEl.appendChild(
      this.#renderSlotBucket(topSlot, topGroup, 'top', showLabels)
    );
    if (hasTopViews && hasBottomViews) {
      const sep = document.createElement('div');
      sep.className = 'rd-edgebar__sep';
      this.#asideEl.appendChild(sep);
    }
    this.#asideEl.appendChild(
      this.#renderSlotBucket(bottomSlot, bottomGroup, 'bottom', showLabels)
    );
    this.#asideEl.appendChild(
      this.#renderSlotBucket(cornerSlot, cornerGroup, 'corner', showLabels)
    );
  }

  #buildSignature(
    showSide: boolean,
    showLabels: boolean,
    topGroup: RedDokiaGroupNode | null,
    bottomGroup: RedDokiaGroupNode | null,
    cornerGroup: RedDokiaGroupNode | null,
    viewsMap: Map<string, { title?: string; icon?: unknown; dirty?: boolean; badge?: string | number }>
  ): string {
    const part = (g: RedDokiaGroupNode | null): string => {
      if (!g || g.views.length === 0) return '-';
      let s = `${g.id}:${g.collapsed ? 1 : 0}:${g.activeViewId || ''}:`;
      for (let i = 0; i < g.views.length; i++) {
        const vid = g.views[i];
        const spec = viewsMap.get(vid);
        const iconKey =
          typeof spec?.icon === 'string' ? spec.icon : spec?.icon ? '#' : '';
        s += `${vid},${spec?.title || ''},${iconKey},${spec?.dirty ? 1 : 0},${spec?.badge ?? ''};`;
      }
      return s;
    };
    return `${showSide ? 1 : 0}:${showLabels ? 1 : 0}|${part(topGroup)}|${part(bottomGroup)}|${part(cornerGroup)}`;
  }

  #renderSlotBucket(
    slot: RedDokiaEdgeSlot,
    groupNode: RedDokiaGroupNode | null,
    bucketKind: 'top' | 'bottom' | 'corner',
    showLabels: boolean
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
        }`;
        btn.title = title || vid;

        if (isActive) {
          const ind = document.createElement('span');
          ind.className = `rd-edgebar__indicator ${
            isLeft
              ? 'rd-edgebar__indicator--left'
              : 'rd-edgebar__indicator--right'
          }`;
          btn.appendChild(ind);
        }

        const iconCleanup = renderIconIntoDom(
          btn,
          icon || 'AppWindow',
          'rd-icon-md',
          this.#customIconBridge
        );
        if (iconCleanup) this.#iconCleanups.push(iconCleanup);

        if (showLabels) {
          const labelSpan = document.createElement('span');
          labelSpan.className = 'rd-edgebar__label';
          labelSpan.textContent = title || vid;
          btn.appendChild(labelSpan);
        }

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
        btn.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.#store.contextMenu = {
            x: e.clientX,
            y: e.clientY,
            viewId: vid,
            groupId,
            source: 'edgebar',
            edgeSlot: slot,
          };
          this.#store.notify();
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
