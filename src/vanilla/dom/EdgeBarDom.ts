import { createSvgIconElement } from '../../core/icons/svgRegistry';
import type { EdgeSlot, GroupNode } from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';
import { type CustomIconBridge, renderIconIntoDom } from './domUtils';

/**
 * Vanilla DOM renderer for a left or right peripheral EdgeBar (`.rd-edgebar`).
 *
 * @ko 좌·우 외곽 사이드바 스트라이프 레일(`.rd-edgebar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class EdgeBarDom {
  private side: 'left' | 'right';
  private store: RedDokiaStore;
  private parentEl: HTMLElement;
  private customIconBridge?: CustomIconBridge;
  private asideEl: HTMLElement | null = null;
  private iconCleanups: Array<() => void> = [];

  constructor(
    side: 'left' | 'right',
    store: RedDokiaStore,
    parentEl: HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.side = side;
    this.store = store;
    this.parentEl = parentEl;
    this.customIconBridge = customIconBridge;
  }

  public sync(anchorBefore?: Node | null): void {
    this.clearIconCleanups();
    const showEdgeBars = this.store.options.showEdgeBars ?? true;
    const showSide =
      this.side === 'left'
        ? (this.store.options.showLeftEdgeBar ?? showEdgeBars) &&
          this.store.layoutState.edgeBars.left
        : (this.store.options.showRightEdgeBar ?? showEdgeBars) &&
          this.store.layoutState.edgeBars.right;

    if (!showSide) {
      if (this.asideEl) {
        this.asideEl.remove();
        this.asideEl = null;
      }
      return;
    }

    if (!this.asideEl) {
      this.asideEl = document.createElement('aside');
      this.asideEl.className = `rd-edgebar ${this.side}`;
      if (anchorBefore) {
        this.parentEl.insertBefore(this.asideEl, anchorBefore);
      } else {
        this.parentEl.appendChild(this.asideEl);
      }
    }

    this.asideEl.innerHTML = '';

    const edgeGroups = this.store.getEdgeGroups();
    const topSlot: EdgeSlot =
      this.side === 'left' ? 'left-top' : 'right-top';
    const bottomSlot: EdgeSlot =
      this.side === 'left' ? 'left-bottom' : 'right-bottom';
    const topGroup =
      this.side === 'left' ? edgeGroups.leftTop : edgeGroups.rightTop;
    const bottomGroup =
      this.side === 'left' ? edgeGroups.leftBottom : edgeGroups.rightBottom;

    this.asideEl.appendChild(this.renderSlotCluster(topSlot, topGroup));
    this.asideEl.appendChild(this.renderSlotCluster(bottomSlot, bottomGroup));
  }

  private renderSlotCluster(
    slot: EdgeSlot,
    groupNode: GroupNode | null
  ): HTMLDivElement {
    const cluster = document.createElement('div');
    cluster.className = 'rd-edge-slot-cluster';
    cluster.setAttribute('data-edge-slot', slot);

    const localeStrings = this.store.getLocaleStrings();
    const viewsMap = this.store.getViewsMap();
    const isDrawerMode = Boolean(
      this.store.layoutState.edgeDrawerSlots?.[slot]
    );
    const hasViews = Boolean(groupNode && groupNode.views.length > 0);

    if (hasViews && groupNode) {
      for (let i = 0; i < groupNode.views.length; i++) {
        const vid = groupNode.views[i];
        const v = viewsMap.get(vid);
        if (!v) continue;

        const isActive =
          !groupNode.collapsed && groupNode.activeViewId === vid;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `rd-edge-btn${isActive ? ' active' : ''}`;
        btn.setAttribute('data-edge-slot', slot);
        btn.title = `${v.title} (${slot})`;

        const iconCleanup = renderIconIntoDom(
          btn,
          v.icon,
          'rd-edge-svg-icon',
          this.customIconBridge
        );
        if (iconCleanup) this.iconCleanups.push(iconCleanup);

        const labelSpan = document.createElement('span');
        labelSpan.textContent = v.title;
        btn.appendChild(labelSpan);

        if (v.badge !== undefined) {
          const badgeSpan = document.createElement('span');
          badgeSpan.style.fontSize = '9px';
          badgeSpan.style.color = '#60a5fa';
          badgeSpan.style.fontWeight = '700';
          badgeSpan.style.writingMode = 'horizontal-tb';
          badgeSpan.textContent = String(v.badge);
          btn.appendChild(badgeSpan);
        }

        btn.addEventListener('click', () => {
          this.store.activateTabInEdgeSlot(slot, vid);
        });
        cluster.appendChild(btn);
      }

      const drawerBtn = document.createElement('button');
      drawerBtn.type = 'button';
      drawerBtn.className = `rd-edge-mode-btn${isDrawerMode ? ' active' : ''}`;
      drawerBtn.title = isDrawerMode
        ? localeStrings.drawerActiveTooltip
        : localeStrings.drawerInactiveTooltip;
      const layerSvg = createSvgIconElement('Layers', 'rd-edge-svg-icon');
      if (layerSvg) drawerBtn.appendChild(layerSvg);
      drawerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.store.toggleEdgeSlotDrawerMode(slot);
      });
      cluster.appendChild(drawerBtn);
    } else {
      const emptyBtn = document.createElement('button');
      emptyBtn.type = 'button';
      emptyBtn.className = 'rd-edge-btn';
      emptyBtn.setAttribute('data-edge-slot', slot);
      emptyBtn.style.opacity = '0.35';
      emptyBtn.textContent = slot.endsWith('top') ? 'TOP' : 'BTM';
      emptyBtn.addEventListener('click', () => {
        this.store.toggleEdgeSlot(slot);
      });
      cluster.appendChild(emptyBtn);
    }

    return cluster;
  }

  private clearIconCleanups(): void {
    for (let i = 0; i < this.iconCleanups.length; i++) {
      this.iconCleanups[i]();
    }
    this.iconCleanups.length = 0;
  }

  public destroy(): void {
    this.clearIconCleanups();
    if (this.asideEl) {
      this.asideEl.remove();
      this.asideEl = null;
    }
  }
}
