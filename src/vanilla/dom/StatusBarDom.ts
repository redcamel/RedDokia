import { createSvgIconElement } from '../../core/icons/svgRegistry';
import type { RedDokiaPopoutWindow, RedDokiaViewSpec } from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';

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
  private barEl: HTMLElement | null = null;
  private leftClusterEl: HTMLDivElement | null = null;
  private rightClusterEl: HTMLDivElement | null = null;
  private customRightSlotEl: HTMLDivElement | null = null;
  private customSlotCleanup: (() => void) | null = null;
  private customSlotUpdate: ((ctrl: RedDokiaStore['controller']) => void) | null =
    null;

  constructor(store: RedDokiaStore, rootEl: HTMLElement) {
    this.store = store;
    this.rootEl = rootEl;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.customRightSlotEl;
  }

  public sync(
    hasReactCustomRightSlot: boolean,
    onCustomSlotHostChange?: () => void
  ): void {
    const visible =
      (this.store.options.showStatusBar ?? true) &&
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
      this.leftClusterEl.className = 'rd-status-cluster';
      this.barEl.appendChild(this.leftClusterEl);

      this.rightClusterEl = document.createElement('div');
      this.rightClusterEl.className = 'rd-status-cluster';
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
    const floatingCount = (this.store.layoutState.floatingGroups || []).length;

    if (this.leftClusterEl) {
      this.leftClusterEl.innerHTML = '';

      if (edgeGroups.bottom) {
        const bottomOpen = !edgeGroups.bottom.collapsed;
        const bottomBtn = document.createElement('button');
        bottomBtn.type = 'button';
        bottomBtn.className = 'rd-status-item';
        bottomBtn.setAttribute('data-edge-slot', 'bottom');
        bottomBtn.style.background = bottomOpen
          ? 'rgba(59, 130, 246, 0.16)'
          : 'transparent';
        bottomBtn.style.border = 'none';
        bottomBtn.style.padding = '2px 6px';
        bottomBtn.style.borderRadius = '4px';
        bottomBtn.style.color = bottomOpen ? '#93c5fd' : 'inherit';
        bottomBtn.style.cursor = 'pointer';
        const icon = createSvgIconElement('PanelBottom', 'rd-status-svg-icon');
        if (icon) bottomBtn.appendChild(icon);
        const span = document.createElement('span');
        span.textContent = localeStrings.statusBarBottom;
        bottomBtn.appendChild(span);
        bottomBtn.addEventListener('click', () => {
          this.store.toggleEdgeSlot('bottom');
        });
        this.leftClusterEl.appendChild(bottomBtn);

        for (let i = 0; i < edgeGroups.bottom.views.length; i++) {
          const vid = edgeGroups.bottom.views[i];
          const v = viewsMap.get(vid);
          if (!v) continue;
          const isTabActive =
            !edgeGroups.bottom.collapsed &&
            edgeGroups.bottom.activeViewId === vid;
          const tabBtn = document.createElement('button');
          tabBtn.type = 'button';
          tabBtn.className = 'rd-status-item';
          tabBtn.style.background = isTabActive
            ? 'rgba(255,255,255,0.08)'
            : 'transparent';
          tabBtn.style.border = 'none';
          tabBtn.style.padding = '1px 6px';
          tabBtn.style.borderRadius = '4px';
          tabBtn.style.color = isTabActive ? 'var(--rd-text-main)' : 'inherit';
          tabBtn.style.cursor = 'pointer';
          tabBtn.style.fontSize = '10.5px';
          tabBtn.textContent = v.title;
          if (v.badge !== undefined) {
            const b = document.createElement('span');
            b.style.color = '#60a5fa';
            b.style.fontWeight = '700';
            b.textContent = ` (${v.badge})`;
            tabBtn.appendChild(b);
          }
          tabBtn.addEventListener('click', () => {
            this.store.activateTabInEdgeSlot('bottom', vid);
          });
          this.leftClusterEl.appendChild(tabBtn);
        }
      }

      const activeItem = document.createElement('span');
      activeItem.className = 'rd-status-item';
      const dot = document.createElement('span');
      dot.className = 'rd-status-dot';
      activeItem.appendChild(dot);
      const text = document.createElement('span');
      text.textContent = `${localeStrings.statusBarActive} ${
        activeViewSpec?.title || activeViewId || 'None'
      }`;
      activeItem.appendChild(text);
      this.leftClusterEl.appendChild(activeItem);
    }

    if (this.rightClusterEl) {
      if (hasReactCustomRightSlot || this.store.options.mountStatusBarRight) {
        if (!this.customRightSlotEl) {
          this.rightClusterEl.innerHTML = '';
          this.customRightSlotEl = document.createElement('div');
          this.customRightSlotEl.className = 'rd-status-cluster';
          this.rightClusterEl.appendChild(this.customRightSlotEl);
          if (this.store.options.mountStatusBarRight) {
            const res = this.store.options.mountStatusBarRight(
              this.customRightSlotEl,
              this.store.controller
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
      } else {
        if (this.customRightSlotEl) {
          this.teardownCustomSlot();
          this.customRightSlotEl = null;
          onCustomSlotHostChange?.();
        }
        this.rightClusterEl.innerHTML = '';

        for (let i = 0; i < this.store.popoutWindows.length; i++) {
          const pw = this.store.popoutWindows[i];
          const label = formatPopoutStatusLabel(pw, viewsMap);
          const popBtn = document.createElement('button');
          popBtn.type = 'button';
          popBtn.className = 'rd-status-item';
          popBtn.title = localeStrings.dockBackToMainWindow;
          popBtn.style.background = 'rgba(20, 184, 166, 0.15)';
          popBtn.style.border = '1px solid rgba(20, 184, 166, 0.35)';
          popBtn.style.borderRadius = '4px';
          popBtn.style.padding = '1px 6px';
          popBtn.style.color = '#5eead4';
          popBtn.style.cursor = 'pointer';
          popBtn.style.fontSize = '10.5px';
          const extIcon = createSvgIconElement(
            'ExternalLink',
            'rd-status-svg-icon'
          );
          if (extIcon) popBtn.appendChild(extIcon);
          const span = document.createElement('span');
          span.textContent = label;
          popBtn.appendChild(span);
          popBtn.addEventListener('click', () => {
            this.store.recallPopoutView(pw.viewId);
          });
          this.rightClusterEl.appendChild(popBtn);
        }

        if (floatingCount > 0) {
          const flSpan = document.createElement('span');
          flSpan.className = 'rd-status-item';
          flSpan.style.color = '#93c5fd';
          const flIcon = createSvgIconElement(
            'AppWindow',
            'rd-status-svg-icon'
          );
          if (flIcon) flSpan.appendChild(flIcon);
          const t = document.createElement('span');
          t.textContent = `Float: ${floatingCount}`;
          flSpan.appendChild(t);
          this.rightClusterEl.appendChild(flSpan);
        }

        const panelsSpan = document.createElement('span');
        panelsSpan.className = 'rd-status-item';
        panelsSpan.textContent = `${localeStrings.statusBarPanels} ${openGroupsCount}/${allGroups.length}`;
        this.rightClusterEl.appendChild(panelsSpan);

        const sizeSpan = document.createElement('span');
        sizeSpan.className = 'rd-status-item';
        sizeSpan.textContent = `${Math.round(
          this.store.containerSize.width
        )}×${Math.round(this.store.containerSize.height)}px`;
        this.rightClusterEl.appendChild(sizeSpan);
      }
    }

    if (created) {
      onCustomSlotHostChange?.();
    }
  }

  private teardownCustomSlot(): void {
    if (this.customSlotCleanup) {
      this.customSlotCleanup();
      this.customSlotCleanup = null;
    }
    this.customSlotUpdate = null;
  }

  public destroy(): void {
    this.teardownCustomSlot();
    if (this.barEl) {
      this.barEl.remove();
      this.barEl = null;
    }
  }
}
