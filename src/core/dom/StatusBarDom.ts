import { createSvgIconElement } from '../icons/svgRegistry';
import type { RedDokiaPopoutWindow, RedDokiaViewSchema } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import { invokeDomSlotHandler } from './domUtils';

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
  viewsMap: Map<string, RedDokiaViewSchema>
): string {
  const { viewId, views } = popWin;
  const title = viewsMap.get(viewId)?.title || viewId;
  const tabCount = views && views.length > 0 ? views.length : 1;
  return tabCount > 1 ? `${title} (+${tabCount - 1})` : title;
}

/**
 * Vanilla DOM renderer for the bottom workbench StatusBar (`.rd-statusbar`).
 *
 * @ko 워크벤치 하단 상태 표시줄(`.rd-statusbar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class StatusBarDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #mountDynamicComponent?: (
    comp: unknown,
    container: HTMLElement,
    initialProps: any
  ) => any;
  #barEl: HTMLElement | null = null;
  #leftClusterEl: HTMLDivElement | null = null;
  #rightClusterEl: HTMLDivElement | null = null;
  #customRightSlotEl: HTMLDivElement | null = null;
  #mountedRenderRightRef: unknown = undefined;
  #customSlotCleanup: (() => void) | null = null;
  #customSlotUpdate: ((arg: any) => void) | null = null;
  #customSlotUsesDynamicMount = false;

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    mountDynamicComponent?: (
      comp: unknown,
      container: HTMLElement,
      initialProps: any
    ) => any
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#mountDynamicComponent = mountDynamicComponent;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.#customRightSlotEl;
  }

  public sync(hasCustomRightSlot: boolean): void {
    const statusBarSpec = this.#store.getActiveStatusBarSpec();
    const {
      statusBarVisible: visible,
      activeGroupId,
    } = this.#store.layoutState;

    if (!visible || !statusBarSpec) {
      if (this.#barEl) {
        this.#teardownCustomSlot();
        this.#barEl.remove();
        this.#barEl = null;
        this.#leftClusterEl = null;
        this.#rightClusterEl = null;
        this.#customRightSlotEl = null;
      }
      return;
    }

    if (!this.#barEl) {
      this.#barEl = document.createElement('footer');
      this.#barEl.className = 'rd-statusbar';

      this.#leftClusterEl = document.createElement('div');
      this.#leftClusterEl.className = 'rd-statusbar__left';
      this.#barEl.appendChild(this.#leftClusterEl);

      this.#rightClusterEl = document.createElement('div');
      this.#rightClusterEl.className = 'rd-statusbar__right';
      this.#barEl.appendChild(this.#rightClusterEl);

      this.#rootEl.appendChild(this.#barEl);
    }

    const localeStrings = this.#store.getLocaleStrings();
    const viewsMap = this.#store.getViewsMap();
    const activeViewId = this.#store.getActiveViewId();
    const activeViewSpec = activeViewId ? viewsMap.get(activeViewId) : undefined;
    const allGroups = this.#store.getAllGroups();
    const openGroupsCount = allGroups.filter((g) => !g.collapsed).length;

    const activeLabel = localeStrings.statusBarActive || 'Active';
    const panelsLabel = localeStrings.statusBarPanels || 'Panels';

    if (this.#leftClusterEl) {
      this.#leftClusterEl.innerHTML = '';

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
        activeViewSpec?.title || activeViewId || activeGroupId;
      activeInfo.appendChild(activeTitle);
      this.#leftClusterEl.appendChild(activeInfo);

      const lgSep = document.createElement('span');
      lgSep.className = 'rd-divider-v rd-statusbar__lg-sep';
      lgSep.setAttribute('aria-hidden', 'true');
      this.#leftClusterEl.appendChild(lgSep);

      const panelsBadge = document.createElement('span');
      panelsBadge.className = 'rd-statusbar__panels-badge';
      const zap = createSvgIconElement('Zap', 'rd-icon-xs');
      if (zap) panelsBadge.appendChild(zap);
      const pTxt = document.createElement('span');
      pTxt.textContent = `${panelsLabel.replace(/:$/, '')}: ${openGroupsCount}`;
      panelsBadge.appendChild(pTxt);
      this.#leftClusterEl.appendChild(panelsBadge);

      const { popoutWindows } = this.#store;
      if (popoutWindows.length > 0) {
        const popList = document.createElement('div');
        popList.className = 'rd-statusbar__popout-list';
        for (let i = 0; i < popoutWindows.length; i++) {
          const pw = popoutWindows[i];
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
            this.#store.recallPopoutView(pw.viewId);
          });
          popList.appendChild(popBtn);
        }
        this.#leftClusterEl.appendChild(popList);
      }
    }

    if (this.#rightClusterEl) {
      this.#rightClusterEl.innerHTML = '';

      const { renderRight } = statusBarSpec;
      const { controller, layoutState } = this.#store;
      const directRenderRight = !hasCustomRightSlot ? renderRight : undefined;

      if (hasCustomRightSlot || directRenderRight) {
        if (
          !this.#customRightSlotEl ||
          this.#mountedRenderRightRef !== directRenderRight
        ) {
          this.#teardownCustomSlot();
          this.#customRightSlotEl = document.createElement('div');
          this.#customRightSlotEl.className = 'rd-statusbar__right';
          this.#mountedRenderRightRef = directRenderRight;

          if (directRenderRight) {
            const slotProps = { controller, layoutState };
            let res: any;
            if (
              this.#mountDynamicComponent &&
              (typeof directRenderRight === 'object' ||
                typeof directRenderRight === 'function')
            ) {
              this.#customSlotUsesDynamicMount = true;
              res = this.#mountDynamicComponent(
                directRenderRight,
                this.#customRightSlotEl,
                slotProps
              );
            } else if (typeof directRenderRight === 'function') {
              this.#customSlotUsesDynamicMount = false;
              res = invokeDomSlotHandler(
                directRenderRight as any,
                this.#customRightSlotEl,
                controller,
                slotProps
              );
            }
            if (typeof res === 'function') {
              this.#customSlotCleanup = res;
            } else if (res && typeof res === 'object') {
              this.#customSlotUpdate = res.update ?? null;
              this.#customSlotCleanup = res.unmount ?? res.destroy ?? null;
            }
          }
        } else if (this.#customSlotUpdate) {
          this.#customSlotUpdate(
            this.#customSlotUsesDynamicMount
              ? { controller, layoutState }
              : controller
          );
        }
        this.#rightClusterEl.appendChild(this.#customRightSlotEl);
      } else if (this.#customRightSlotEl) {
        this.#teardownCustomSlot();
        this.#customRightSlotEl = null;
        this.#mountedRenderRightRef = undefined;
      }
    }
  }

  #teardownCustomSlot(): void {
    if (this.#customSlotCleanup) {
      this.#customSlotCleanup();
      this.#customSlotCleanup = null;
    }
    this.#customSlotUpdate = null;
    this.#customSlotUsesDynamicMount = false;
  }

  public destroy(): void {
    this.#teardownCustomSlot();
    if (this.#barEl) {
      this.#barEl.remove();
      this.#barEl = null;
    }
  }
}
