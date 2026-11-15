import { createSvgIconElement } from '../icons/svgRegistry';
import type { RedDokiaPopoutWindow, RedDokiaViewSpec } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import {
  type CustomIconBridge,
  invokeDomSlotHandler,
  renderIconIntoDom,
} from './domUtils';

/**
 * Formats the display label for a pop-out window chip in the status bar, appending `(+N)` when the pop-out hosts multiple tabs.
 *
 * @param popWin - Pop-out window state record
 * @param viewsMap - Lookup map of registered view specifications
 * @returns Formatted label string (e.g. `'Shader Editor (+2)'`)
 * @ko 하단 상태 표시줄의 팝아웃 복귀 칩 라벨을 포맷팅합니다 (다중 탭 팝아웃일 경우 `(+N)` 배지 텍스트를 덧붙입니다).
 */
export function formatPopoutStatusLabel(
  popWin: RedDokiaPopoutWindow,
  viewsMap: Map<string, RedDokiaViewSpec>
): string {
  const title = viewsMap.get(popWin.viewId)?.title || popWin.viewId;
  const tabCount =
    popWin.views && popWin.views.length > 0 ? popWin.views.length : 1;
  return tabCount > 1 ? `${title} (+${tabCount - 1})` : title;
}

/**
 * Vanilla DOM renderer for the bottom workbench StatusBar (`.rd-statusbar`).
 *
 * @ko 워크벤치 하단 상태 표시줄(`.rd-statusbar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class StatusBarDom {
  private store: RedDokiaStore;
  private rootEl: HTMLElement;
  private customIconBridge?: CustomIconBridge;
  private dragManager?: DockDragManager;
  private barEl: HTMLElement | null = null;
  private leftClusterEl: HTMLDivElement | null = null;
  private rightClusterEl: HTMLDivElement | null = null;
  private customRightSlotEl: HTMLDivElement | null = null;
  private customSlotCleanup: (() => void) | null = null;
  private customSlotUpdate: ((ctrl: RedDokiaStore['controller']) => void) | null =
    null;
  private iconCleanups: Array<() => void> = [];

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    customIconBridge?: CustomIconBridge,
    dragManager?: DockDragManager
  ) {
    this.store = store;
    this.rootEl = rootEl;
    this.customIconBridge = customIconBridge;
    this.dragManager = dragManager;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.customRightSlotEl;
  }

  public sync(
    hasCustomRightSlot: boolean,
    onCustomSlotHostChange?: () => void
  ): void {
    this.clearIconCleanups();
    const visible =
      (this.store.options.showStatusBar ?? false) &&
      this.store.layoutState.statusBarVisible;

    if (!visible) {
      if (this.barEl) {
        this.teardownCustomSlot();
        this.barEl.remove();
        this.barEl = null;
        this.leftClusterEl = null;
        this.rightClusterEl = null;
        this.customRightSlotEl = null;
        onCustomSlotHostChange?.();
      }
      return;
    }

    let created = false;
    if (!this.barEl) {
      created = true;
      this.barEl = document.createElement('footer');
      this.barEl.className = 'rd-statusbar';

      this.leftClusterEl = document.createElement('div');
      this.leftClusterEl.className = 'rd-statusbar__left';
      this.barEl.appendChild(this.leftClusterEl);

      this.rightClusterEl = document.createElement('div');
      this.rightClusterEl.className = 'rd-statusbar__right';
      this.barEl.appendChild(this.rightClusterEl);

      this.rootEl.appendChild(this.barEl);
    }

    const localeStrings = this.store.getLocaleStrings();
    const viewsMap = this.store.getViewsMap();
    const edgeGroups = this.store.getEdgeGroups();
    const activeViewId = this.store.getActiveViewId();
    const activeViewSpec = activeViewId ? viewsMap.get(activeViewId) : undefined;
    const allGroups = this.store.getAllGroups();
    const openGroupsCount = allGroups.filter((g) => !g.collapsed).length;
    const activeTheme = this.store.getActiveTheme();

    const showEdgeBars = this.store.options.showEdgeBars ?? false;
    const bottomBarEnabled = this.store.layoutState.edgeBars.bottom;
    const bottomGroup = edgeGroups.bottom;
    const isBottomOpen = Boolean(bottomGroup && !bottomGroup.collapsed);
    const isBottomDrawer = Boolean(
      this.store.layoutState.edgeDrawerSlots?.bottom
    );
    const bottomLabel = localeStrings.statusBarBottom || 'Bottom';
    const activeLabel = localeStrings.statusBarActive || 'Active';
    const panelsLabel = localeStrings.statusBarPanels || 'Panels';

    if (this.leftClusterEl) {
      this.leftClusterEl.innerHTML = '';

      if (showEdgeBars && bottomBarEnabled) {
        const bottomBtn = document.createElement('button');
        bottomBtn.type = 'button';
        bottomBtn.setAttribute('aria-expanded', String(isBottomOpen));
        bottomBtn.setAttribute('data-edge-slot', 'bottom');
        bottomBtn.title = `${bottomLabel}${isBottomDrawer ? ' (Drawer)' : ''}`;
        bottomBtn.className = `rd-statusbar__bottom-btn${
          isBottomOpen ? ' rd-statusbar__bottom-btn--active' : ''
        }${isBottomDrawer ? ' rd-statusbar__bottom-btn--drawer' : ''}`;

        const termIcon = createSvgIconElement(
          'Terminal',
          `rd-icon-xs ${isBottomDrawer ? 'rd-icon-teal' : 'rd-icon-accent'}`
        );
        if (termIcon) bottomBtn.appendChild(termIcon);

        const span = document.createElement('span');
        span.textContent = `${bottomLabel} (${
          bottomGroup ? bottomGroup.views.length : 0
        })`;
        bottomBtn.appendChild(span);

        if (isBottomDrawer && !isBottomOpen) {
          const dot = document.createElement('span');
          dot.className = 'rd-statusbar__drawer-dot';
          bottomBtn.appendChild(dot);
        }

        bottomBtn.addEventListener('click', () => {
          this.store.toggleEdgeSlot('bottom');
        });
        this.leftClusterEl.appendChild(bottomBtn);

        if (bottomGroup && bottomGroup.views.length > 0) {
          const tabsWrap = document.createElement('div');
          tabsWrap.className = 'rd-statusbar__bottom-tabs';
          tabsWrap.setAttribute('role', 'group');
          tabsWrap.setAttribute('aria-label', bottomLabel);

          for (let i = 0; i < bottomGroup.views.length; i++) {
            const vid = bottomGroup.views[i];
            const v = viewsMap.get(vid);
            if (!v) continue;
            const isTabActive =
              isBottomOpen && bottomGroup.activeViewId === vid;
            const tabBtn = document.createElement('button');
            tabBtn.type = 'button';
            tabBtn.setAttribute('aria-pressed', String(isTabActive));
            tabBtn.className = `rd-statusbar__bottom-tab${
              isTabActive ? ' rd-statusbar__bottom-tab--active' : ''
            }`;
            tabBtn.title = `${v.title} (${bottomLabel})`;

            if (typeof v.icon === 'string') {
              const vIcon = createSvgIconElement(v.icon, 'rd-icon-xs');
              if (vIcon) tabBtn.appendChild(vIcon);
            } else if (v.icon) {
              const cleanup = renderIconIntoDom(
                tabBtn,
                v.icon,
                'rd-icon-xs',
                this.customIconBridge
              );
              if (cleanup) this.iconCleanups.push(cleanup);
            }

            const lbl = document.createElement('span');
            lbl.className = 'rd-statusbar__bottom-tab-label';
            lbl.textContent = v.title;
            tabBtn.appendChild(lbl);

            if (v.badge !== undefined && v.badge !== '') {
              const b = document.createElement('span');
              b.className = 'rd-statusbar__bottom-tab-badge';
              b.textContent = String(v.badge);
              tabBtn.appendChild(b);
            }

            if (v.dirty) {
              const d = document.createElement('span');
              d.className = 'rd-statusbar__bottom-tab-dirty';
              tabBtn.appendChild(d);
            }

            tabBtn.addEventListener('pointerdown', (e) => {
              if (e.button === 0 && this.dragManager) {
                this.dragManager.startDockDragSession(
                  e,
                  'tab',
                  vid,
                  bottomGroup.id
                );
              }
            });
            tabBtn.addEventListener('click', () => {
              this.store.activateTabInEdgeSlot('bottom', vid);
            });
            tabsWrap.appendChild(tabBtn);
          }

          this.leftClusterEl.appendChild(tabsWrap);
        }

        const sep1 = document.createElement('span');
        sep1.className = 'rd-divider-v';
        sep1.setAttribute('aria-hidden', 'true');
        this.leftClusterEl.appendChild(sep1);
      }

      const activeInfo = document.createElement('div');
      activeInfo.className = 'rd-statusbar__active-info';
      const activeLbl = document.createElement('span');
      activeLbl.className = 'rd-statusbar__active-label';
      activeLbl.textContent = activeLabel.replace(/:$/, '');
      activeInfo.appendChild(activeLbl);
      const chev = createSvgIconElement('ChevronRight', 'rd-icon-xs');
      if (chev) activeInfo.appendChild(chev);
      const activeTitle = document.createElement('span');
      activeTitle.className = 'rd-statusbar__active-title';
      activeTitle.textContent =
        activeViewSpec?.title ||
        activeViewId ||
        this.store.layoutState.activeGroupId;
      activeInfo.appendChild(activeTitle);
      this.leftClusterEl.appendChild(activeInfo);

      const lgSep = document.createElement('span');
      lgSep.className = 'rd-divider-v rd-statusbar__lg-sep';
      lgSep.setAttribute('aria-hidden', 'true');
      this.leftClusterEl.appendChild(lgSep);

      const panelsBadge = document.createElement('span');
      panelsBadge.className = 'rd-statusbar__panels-badge';
      const zap = createSvgIconElement('Zap', 'rd-icon-xs');
      if (zap) panelsBadge.appendChild(zap);
      const pTxt = document.createElement('span');
      pTxt.textContent = `${panelsLabel.replace(/:$/, '')}: ${openGroupsCount}`;
      panelsBadge.appendChild(pTxt);
      this.leftClusterEl.appendChild(panelsBadge);

      if (this.store.popoutWindows.length > 0) {
        const popList = document.createElement('div');
        popList.className = 'rd-statusbar__popout-list';
        for (let i = 0; i < this.store.popoutWindows.length; i++) {
          const pw = this.store.popoutWindows[i];
          const label = formatPopoutStatusLabel(pw, viewsMap);
          const popBtn = document.createElement('button');
          popBtn.type = 'button';
          popBtn.className = 'rd-statusbar__popout-btn';
          popBtn.title = localeStrings.dockBackToMainWindow;
          const extIcon = createSvgIconElement('ExternalLink', 'rd-icon-xs');
          if (extIcon) popBtn.appendChild(extIcon);
          const span = document.createElement('span');
          span.textContent = label;
          popBtn.appendChild(span);
          popBtn.addEventListener('click', () => {
            this.store.recallPopoutView(pw.viewId);
          });
          popList.appendChild(popBtn);
        }
        this.leftClusterEl.appendChild(popList);
      }
    }

    if (this.rightClusterEl) {
      this.rightClusterEl.innerHTML = '';

      const statusRightSlotFn =
        (!hasCustomRightSlot &&
        typeof this.store.options.renderStatusBarRight === 'function'
          ? (this.store.options.renderStatusBarRight as any)
          : undefined) ?? this.store.options.mountStatusBarRight;

      if (hasCustomRightSlot || statusRightSlotFn) {
        if (!this.customRightSlotEl) {
          this.customRightSlotEl = document.createElement('div');
          this.customRightSlotEl.className = 'rd-statusbar__right';
          if (statusRightSlotFn) {
            const res = invokeDomSlotHandler(
              statusRightSlotFn,
              this.customRightSlotEl,
              this.store.controller,
              { controller: this.store.controller }
            );
            if (typeof res === 'function') {
              this.customSlotCleanup = res;
            } else if (res && typeof res === 'object') {
              this.customSlotUpdate = res.update ?? null;
              this.customSlotCleanup = res.unmount ?? null;
            }
          }
          onCustomSlotHostChange?.();
        } else if (this.customSlotUpdate) {
          this.customSlotUpdate(this.store.controller);
        }
        this.rightClusterEl.appendChild(this.customRightSlotEl);
      } else if (this.customRightSlotEl) {
        this.teardownCustomSlot();
        this.customRightSlotEl = null;
        onCustomSlotHostChange?.();
      }

      const themeSpan = document.createElement('span');
      themeSpan.className = 'rd-statusbar__sm-only';
      themeSpan.textContent = activeTheme.label;
      this.rightClusterEl.appendChild(themeSpan);

      const sep = document.createElement('span');
      sep.className = 'rd-divider-v rd-statusbar__sm-only';
      sep.setAttribute('aria-hidden', 'true');
      this.rightClusterEl.appendChild(sep);

      const sizeSpan = document.createElement('span');
      sizeSpan.textContent = `${Math.round(
        this.store.containerSize.width
      )}×${Math.round(this.store.containerSize.height)}`;
      this.rightClusterEl.appendChild(sizeSpan);
    }

    if (created) {
      onCustomSlotHostChange?.();
    }
  }

  private clearIconCleanups(): void {
    for (let i = 0; i < this.iconCleanups.length; i++) {
      this.iconCleanups[i]();
    }
    this.iconCleanups.length = 0;
  }

  private teardownCustomSlot(): void {
    if (this.customSlotCleanup) {
      this.customSlotCleanup();
      this.customSlotCleanup = null;
    }
    this.customSlotUpdate = null;
  }

  public destroy(): void {
    this.clearIconCleanups();
    this.teardownCustomSlot();
    if (this.barEl) {
      this.barEl.remove();
      this.barEl = null;
    }
  }
}
