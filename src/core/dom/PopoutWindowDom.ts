import {
  createSvgIconElement,
  REDDOKIA_FAVICON_SVG,
} from '../icons/svgRegistry';
import {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from '../styles/ensureRedDokiaStyles';
import type { RedDokiaPopoutWindow } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import {
  applyThemeCssVars,
  populateTabContent,
  safeMoveElement,
} from './domUtils';

/**
 * Built-in RedDokia SVG favicon used as fallback when neither `popoutFavicon` nor a host `<link rel*="icon">` is present.
 *
 * @ko `popoutFavicon` 옵션과 호스트 `<link rel*="icon">`이 모두 없을 때 기본으로 적용되는 내장 RedDokia SVG 파비콘 데이터 URI입니다.
 */
export const DEFAULT_REDDOKIA_POPOUT_FAVICON =
  'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(REDDOKIA_FAVICON_SVG);

/**
 * Resolves the pop-out window favicon source in priority order:
 * explicit `popoutFavicon`, host document icon links, or `DEFAULT_REDDOKIA_POPOUT_FAVICON`.
 *
 * @internal
 * @ko 팝아웃 창의 파비콘 소스를 우선순위(`popoutFavicon` → 호스트 문서 아이콘 → 내장 기본 SVG)에 따라 결정합니다.
 */
export function resolvePopoutFaviconSource(
  customFavicon: string | undefined,
  hasHostIcon: boolean,
  baseHref: string
): { mode: 'custom'; href: string; isSvg: boolean } | { mode: 'host' } | { mode: 'default'; href: string; isSvg: true } {
  const trimmed = customFavicon?.trim();
  if (trimmed) {
    let resolvedHref = trimmed;
    try {
      resolvedHref = new URL(trimmed, baseHref).href;
    } catch {
      resolvedHref = trimmed;
    }
    const isSvg =
      /^data:image\/svg\+xml/i.test(resolvedHref) ||
      /\.svg(?:[?#].*)?$/i.test(resolvedHref);
    return { mode: 'custom', href: resolvedHref, isSvg };
  }
  if (hasHostIcon) {
    return { mode: 'host' };
  }
  return {
    mode: 'default',
    href: DEFAULT_REDDOKIA_POPOUT_FAVICON,
    isSvg: true,
  };
}

interface PopoutWindowDomEntry {
  popId: string;
  childWin: Window;
  rootEl: HTMLDivElement;
  tabListEl: HTMLDivElement;
  actionsEl: HTMLDivElement;
  bodyEl: HTMLDivElement;
  observer: MutationObserver | null;
  mountedViewId: string | null;
  appliedFaviconKey: string | null;
  resizeRafId: number;
  onResize: () => void;
  onClosed: () => void;
  onForwardMouseUp: (e: MouseEvent) => void;
  onForwardPointerUp: (e: PointerEvent) => void;
  onForwardTouchEnd: () => void;
  onForwardKeyDown: (e: KeyboardEvent) => void;
  onForwardKeyUp: (e: KeyboardEvent) => void;
  onForwardBlur: () => void;
}

/**
 * Vanilla DOM manager for OS-level native browser pop-out windows (`window.open`).
 * Synchronizes `<style>` and `<link>` stylesheets into the child document, adopts the persistent view `hostEl` across documents without unmounting, and forwards pointer/mouse release and keyboard events back to the host `window` so 3D camera controllers (`OrbitController`, `OrbitControls`) work seamlessly.
 *
 * @ko 별도 OS 브라우저 창(`window.open`)으로 분리된 팝아웃 윈도우를 관리하며, 스타일시트 동기화, 언마운트 없는 뷰 `hostEl` 교차 문서 이동(`adoptNode`), 그리고 3D 카메라 컨트롤러(`OrbitController`, `OrbitControls`) 호환을 위한 포인터·키보드 이벤트 호스트 `window` 포워딩을 처리하는 Vanilla DOM 매니저입니다.
 */
export class PopoutWindowDom {
  #store: RedDokiaStore;
  #getOrCreateViewHost: (viewId: string) => HTMLElement;
  #parkingFrameEl: HTMLElement;
  #entries: Map<string, PopoutWindowDomEntry> = new Map();
  #boundOnHostUnload: (() => void) | null = null;

  constructor(
    store: RedDokiaStore,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    parkingFrameEl: HTMLElement
  ) {
    this.#store = store;
    this.#getOrCreateViewHost = getOrCreateViewHost;
    this.#parkingFrameEl = parkingFrameEl;

    if (typeof window !== 'undefined') {
      this.#boundOnHostUnload = () => {
        for (const entry of this.#entries.values()) {
          if (!entry.childWin.closed) {
            try {
              entry.childWin.close();
            } catch {
              // Ignore cross-window close errors during host unload
            }
          }
        }
      };
      // Listen to both beforeunload and pagehide for reliable Safari/mobile pop-out teardown
      window.addEventListener('beforeunload', this.#boundOnHostUnload);
      window.addEventListener('pagehide', this.#boundOnHostUnload);
    }
  }

  public sync(): void {
    if (typeof window === 'undefined') return;

    const { popoutWindows } = this.#store;
    const activeIds = new Set<string>();

    for (let i = 0; i < popoutWindows.length; i++) {
      const p = popoutWindows[i];
      const popId = p.id || p.viewId;
      activeIds.add(popId);
      this.#syncSinglePopout(popId, p);
    }

    for (const [popId, entry] of this.#entries.entries()) {
      if (!activeIds.has(popId)) {
        this.#closePopoutEntry(entry);
        this.#entries.delete(popId);
      }
    }
  }

  #syncSinglePopout(popId: string, p: RedDokiaPopoutWindow): void {
    const { views, viewId, width, height } = p;
    const viewsList = views && views.length > 0 ? views : [viewId];
    const activeViewId = viewsList.includes(viewId) ? viewId : viewsList[0];
    const viewsMap = this.#store.getViewsMap();
    const localeStrings = this.#store.getLocaleStrings();
    const theme = this.#store.getActiveTheme();
    const activeSchema = viewsMap.get(activeViewId);

    let entry = this.#entries.get(popId);
    if (!entry || entry.childWin.closed) {
      const features = `width=${width || 760},height=${
        height || 540
      },menubar=no,toolbar=no,location=no,status=no,resizable=yes`;
      const childWin = window.open('', `reddokia_popout_${popId}`, features);
      if (!childWin) {
        // Roll back immediately if the browser blocks window.open (e.g. Safari popup blocker)
        this.#store.redockPopoutGroup(activeViewId);
        return;
      }

      const doc = childWin.document;
      doc.head.innerHTML = '';
      doc.body.innerHTML = '';
      doc.body.style.margin = '0';
      doc.body.style.padding = '0';
      doc.body.style.overflow = 'hidden';
      const isLightBase =
        (theme.base ?? (theme.id === 'light' ? 'light' : 'dark')) === 'light';
      doc.body.style.background =
        theme.shellBg || (isLightBase ? '#ebecf0' : '#090b10');
      doc.body.style.color =
        theme.textMain || (isLightBase ? '#1e1f22' : '#e2e8f0');
      doc.body.style.fontFamily =
        theme.fontSans || 'Inter, system-ui, sans-serif';

      const syncStyles = () => {
        const { injectStyles, styleNonce } = this.#store.options;
        ensureRedDokiaStyles(doc, {
          disabled: injectStyles === false,
          nonce: styleNonce,
        });
        doc.head
          .querySelectorAll('[data-rd-synced-style]')
          .forEach((n) => n.remove());
        const headNodes = document.head.querySelectorAll(
          'style, link[rel="stylesheet"]'
        );
        headNodes.forEach((node) => {
          if (node.id === REDDOKIA_STYLE_ELEMENT_ID) return;
          const clone = node.cloneNode(true) as HTMLElement;
          if (node.tagName === 'LINK' && (node as HTMLLinkElement).href) {
            (clone as HTMLLinkElement).href = (node as HTMLLinkElement).href;
          } else if (node.tagName === 'STYLE' && styleNonce) {
            clone.setAttribute('nonce', styleNonce);
          }
          clone.setAttribute('data-rd-synced-style', 'true');
          doc.head.appendChild(clone);
        });
      };
      syncStyles();

      const observer = new MutationObserver(() => {
        syncStyles();
        const currentEntry = this.#entries.get(popId);
        if (currentEntry) {
          this.#syncPopoutFavicon(currentEntry);
        }
      });
      observer.observe(document.head, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['href', 'rel'],
      });

      const rootEl = doc.createElement('div');
      rootEl.className = 'reddokia-root rd-popout';
      rootEl.style.width = '100vw';
      rootEl.style.height = '100vh';
      rootEl.style.display = 'flex';
      rootEl.style.flexDirection = 'column';

      const headerEl = doc.createElement('header');
      headerEl.className = 'rd-popout__header';

      const titleWrapEl = doc.createElement('div');
      titleWrapEl.className = 'rd-popout__title-wrap';

      const tabListEl = doc.createElement('div');
      tabListEl.className = 'rd-tab-list';
      tabListEl.setAttribute('role', 'tablist');
      tabListEl.style.flex = '1';
      titleWrapEl.appendChild(tabListEl);

      headerEl.appendChild(titleWrapEl);

      const actionsEl = doc.createElement('div');
      actionsEl.className = 'rd-group-actions';
      headerEl.appendChild(actionsEl);

      const bodyEl = doc.createElement('div');
      bodyEl.className = 'rd-popout__body';
      bodyEl.style.flex = '1 1 0%';
      bodyEl.style.display = 'flex';
      bodyEl.style.flexDirection = 'column';
      bodyEl.style.minWidth = '0';
      bodyEl.style.minHeight = '0';
      bodyEl.style.position = 'relative';
      bodyEl.style.overflow = 'hidden';

      rootEl.appendChild(headerEl);
      rootEl.appendChild(bodyEl);
      doc.body.appendChild(rootEl);

      let closedHandled = false;
      const onClosed = () => {
        if (closedHandled) return;
        closedHandled = true;
        const currentEntry = this.#entries.get(popId);
        if (!currentEntry) return;
        if (currentEntry.resizeRafId) {
          cancelAnimationFrame(currentEntry.resizeRafId);
          currentEntry.resizeRafId = 0;
        }
        const recallTarget = currentEntry.mountedViewId || activeViewId;
        if (currentEntry.mountedViewId) {
          const hostEl = this.#getOrCreateViewHost(currentEntry.mountedViewId);
          hostEl.style.display = 'none';
          this.#parkingFrameEl.appendChild(hostEl);
          currentEntry.mountedViewId = null;
        }
        currentEntry.observer?.disconnect();
        this.#entries.delete(popId);
        this.#store.redockPopoutGroup(recallTarget);
      };

      const onResize = () => {
        const currentEntry = this.#entries.get(popId);
        if (!currentEntry || currentEntry.resizeRafId) return;
        currentEntry.resizeRafId = requestAnimationFrame(() => {
          currentEntry.resizeRafId = 0;
          const vid = currentEntry.mountedViewId;
          if (!vid) return;
          const { clientWidth, clientHeight } = currentEntry.bodyEl;
          if (clientWidth > 0 && clientHeight > 0) {
            p.width = clientWidth;
            p.height = clientHeight;
          }
          this.#store.options.onViewResize?.({
            [vid]: {
              viewId: vid,
              groupId: popId,
              top: 0,
              left: 0,
              width: clientWidth,
              height: clientHeight,
              element: this.#getOrCreateViewHost(vid),
            },
          });
        });
      };

      // Forward pointer/mouse release and keyboard events from child OS window to host window
      // so 3D camera controllers (e.g. RedGPU OrbitController / FreeController, Three.js OrbitControls)
      // bound to host window listeners continue working seamlessly after adoptNode pop-out.
      const onForwardMouseUp = (e: MouseEvent) => {
        if (typeof window === 'undefined') return;
        window.dispatchEvent(
          new MouseEvent('mouseup', {
            clientX: e.clientX,
            clientY: e.clientY,
            button: e.button,
            buttons: e.buttons,
          })
        );
      };
      const onForwardPointerUp = (e: PointerEvent) => {
        if (typeof window === 'undefined' || typeof PointerEvent === 'undefined') return;
        window.dispatchEvent(
          new PointerEvent('pointerup', {
            clientX: e.clientX,
            clientY: e.clientY,
            button: e.button,
            buttons: e.buttons,
            pointerId: e.pointerId,
          })
        );
      };
      const onForwardTouchEnd = () => {
        if (typeof window === 'undefined') return;
        window.dispatchEvent(new Event('touchend'));
      };
      const onForwardKeyDown = (e: KeyboardEvent) => {
        if (typeof window === 'undefined') return;
        window.dispatchEvent(
          new KeyboardEvent('keydown', {
            key: e.key,
            code: e.code,
            ctrlKey: e.ctrlKey,
            shiftKey: e.shiftKey,
            altKey: e.altKey,
            metaKey: e.metaKey,
          })
        );
      };
      const onForwardKeyUp = (e: KeyboardEvent) => {
        if (typeof window === 'undefined') return;
        window.dispatchEvent(
          new KeyboardEvent('keyup', {
            key: e.key,
            code: e.code,
            ctrlKey: e.ctrlKey,
            shiftKey: e.shiftKey,
            altKey: e.altKey,
            metaKey: e.metaKey,
          })
        );
      };
      const onForwardBlur = () => {
        if (typeof window === 'undefined') return;
        window.dispatchEvent(new Event('blur'));
      };

      entry = {
        popId,
        childWin,
        rootEl,
        tabListEl,
        actionsEl,
        bodyEl,
        observer,
        mountedViewId: null,
        appliedFaviconKey: null,
        resizeRafId: 0,
        onResize,
        onClosed,
        onForwardMouseUp,
        onForwardPointerUp,
        onForwardTouchEnd,
        onForwardKeyDown,
        onForwardKeyUp,
        onForwardBlur,
      };
      this.#entries.set(popId, entry);

      // Bind both beforeunload and pagehide so Safari reliably redocks on window close
      childWin.addEventListener('beforeunload', onClosed);
      childWin.addEventListener('pagehide', onClosed);
      childWin.addEventListener('resize', onResize);
      childWin.addEventListener('mouseup', onForwardMouseUp);
      childWin.addEventListener('pointerup', onForwardPointerUp);
      childWin.addEventListener('touchend', onForwardTouchEnd);
      childWin.addEventListener('keydown', onForwardKeyDown);
      childWin.addEventListener('keyup', onForwardKeyUp);
      childWin.addEventListener('blur', onForwardBlur);
    }

    const { childWin, rootEl, tabListEl, actionsEl, bodyEl, mountedViewId } =
      entry;
    const doc = childWin.document;
    this.#syncPopoutFavicon(entry);
    doc.title = `${activeSchema?.title || activeViewId}${
      viewsList.length > 1 ? ` (+${viewsList.length - 1})` : ''
    } — RedDokia Pop-out`;

    applyThemeCssVars(rootEl, theme);
    const panelShape = this.#store.getActivePanelShape();
    if (rootEl.getAttribute('data-reddokia-panel-shape') !== panelShape) {
      rootEl.setAttribute('data-reddokia-panel-shape', panelShape);
    }

    const isEdgeOrigin = Boolean(p.originEdgeSlot);
    rootEl.classList.toggle('rd-popout--edge', isEdgeOrigin);

    tabListEl.innerHTML = '';
    for (let idx = 0; idx < viewsList.length; idx++) {
      const vid = viewsList[idx];
      const spec = viewsMap.get(vid);
      const isAct = vid === activeViewId;

      const tabDiv = doc.createElement('div');
      tabDiv.setAttribute('role', 'tab');
      tabDiv.setAttribute('aria-selected', String(isAct));
      tabDiv.tabIndex = isAct ? 0 : -1;
      tabDiv.className = [
        'rd-tab',
        isEdgeOrigin && viewsList.length === 1 ? 'edgebar-single' : '',
        isAct ? 'active' : '',
        spec?.pinned ? 'pinned' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const isClosable =
        !spec?.pinned &&
        (isEdgeOrigin ? spec?.closable === true : spec?.closable !== false);

      populateTabContent(tabDiv, {
        title: spec?.title || vid,
        icon: spec?.icon,
        badge: spec?.badge,
        pinned: spec?.pinned,
        dirty: spec?.dirty,
        isClosable,
        localeStrings,
        doc,
        fallbackIconName: 'AppWindow',
        resolveRelativeImageUrl: true,
        closeIconClass: 'rd-icon-xs',
        onClose: () => this.#store.requestCloseView(vid),
      });

      tabDiv.addEventListener('click', () => {
        this.#store.activatePopoutTab(popId, vid);
      });
      tabDiv.addEventListener('auxclick', (e) => {
        if (e.button === 1 && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          this.#store.requestCloseView(vid);
        }
      });
      tabDiv.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const step = e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + viewsList.length) % viewsList.length;
          this.#store.activatePopoutTab(popId, viewsList[nextIdx]);
        } else if (e.key === 'Delete' && isClosable) {
          e.preventDefault();
          this.#store.requestCloseView(vid);
        }
      });

      tabListEl.appendChild(tabDiv);
    }

    actionsEl.innerHTML = '';
    const dockBackBtn = doc.createElement('button');
    dockBackBtn.type = 'button';
    dockBackBtn.className = 'rd-popout__dock-btn';
    const laySvg = createSvgIconElement(
      isEdgeOrigin ? 'ArrowRightToLine' : 'Layout',
      'rd-icon-xs',
      doc
    );
    if (laySvg) dockBackBtn.appendChild(laySvg);
    const span = doc.createElement('span');
    span.textContent = isEdgeOrigin
      ? localeStrings.redockToEdgeBar
      : localeStrings.redockToMainWindow;
    dockBackBtn.appendChild(span);
    dockBackBtn.addEventListener('click', () => {
      this.#store.redockPopoutGroup(activeViewId);
    });
    actionsEl.appendChild(dockBackBtn);

    if (mountedViewId && mountedViewId !== activeViewId) {
      const prevHost = this.#getOrCreateViewHost(mountedViewId);
      prevHost.style.display = 'none';
      this.#parkingFrameEl.appendChild(prevHost);
    }
    const activeHostEl = this.#getOrCreateViewHost(activeViewId);
    activeHostEl.style.display = 'flex';
    const isNewMount = mountedViewId !== activeViewId;
    safeMoveElement(bodyEl, activeHostEl);
    entry.mountedViewId = activeViewId;
    if (isNewMount) {
      entry.onResize();
    }
  }

  #syncPopoutFavicon(entry: PopoutWindowDomEntry): void {
    const doc = entry.childWin.document;
    const hostIcons = document.head.querySelectorAll('link[rel*="icon"]');
    const resolved = resolvePopoutFaviconSource(
      this.#store.options.popoutFavicon,
      hostIcons.length > 0,
      window.location.href
    );

    if (resolved.mode === 'custom' || resolved.mode === 'default') {
      const nextKey = `${resolved.mode}:${resolved.href}`;
      if (entry.appliedFaviconKey === nextKey) return;
      entry.appliedFaviconKey = nextKey;

      doc.head
        .querySelectorAll('[data-rd-popout-favicon]')
        .forEach((n) => n.remove());
      const link = doc.createElement('link');
      link.rel = 'icon';
      if (resolved.isSvg) {
        link.type = 'image/svg+xml';
      }
      link.href = resolved.href;
      link.setAttribute('data-rd-popout-favicon', 'true');
      doc.head.appendChild(link);
      return;
    }

    let hostKey = 'host:';
    for (let i = 0; i < hostIcons.length; i++) {
      const el = hostIcons[i] as HTMLLinkElement;
      hostKey += `${el.rel}|${el.href}|${el.type};`;
    }
    if (entry.appliedFaviconKey === hostKey) return;
    entry.appliedFaviconKey = hostKey;

    doc.head
      .querySelectorAll('[data-rd-popout-favicon]')
      .forEach((n) => n.remove());
    for (let i = 0; i < hostIcons.length; i++) {
      const el = hostIcons[i] as HTMLLinkElement;
      const clone = el.cloneNode(true) as HTMLLinkElement;
      if (el.href) {
        clone.href = el.href;
      }
      clone.setAttribute('data-rd-popout-favicon', 'true');
      doc.head.appendChild(clone);
    }
  }

  #closePopoutEntry(entry: PopoutWindowDomEntry): void {
    const {
      observer,
      mountedViewId,
      childWin,
      resizeRafId,
      onResize,
      onClosed,
      onForwardMouseUp,
      onForwardPointerUp,
      onForwardTouchEnd,
      onForwardKeyDown,
      onForwardKeyUp,
      onForwardBlur,
    } = entry;
    observer?.disconnect();
    if (resizeRafId) {
      cancelAnimationFrame(resizeRafId);
      entry.resizeRafId = 0;
    }
    try {
      childWin.removeEventListener('beforeunload', onClosed);
      childWin.removeEventListener('pagehide', onClosed);
      childWin.removeEventListener('resize', onResize);
      childWin.removeEventListener('mouseup', onForwardMouseUp);
      childWin.removeEventListener('pointerup', onForwardPointerUp);
      childWin.removeEventListener('touchend', onForwardTouchEnd);
      childWin.removeEventListener('keydown', onForwardKeyDown);
      childWin.removeEventListener('keyup', onForwardKeyUp);
      childWin.removeEventListener('blur', onForwardBlur);
    } catch {
      // Ignore cross-window listener removal errors
    }
    if (mountedViewId) {
      const hostEl = this.#getOrCreateViewHost(mountedViewId);
      hostEl.style.display = 'none';
      this.#parkingFrameEl.appendChild(hostEl);
      entry.mountedViewId = null;
    }
    if (!childWin.closed) {
      try {
        childWin.close();
      } catch {
        // Ignore cross-window close errors
      }
    }
  }

  public destroy(): void {
    if (this.#boundOnHostUnload && typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', this.#boundOnHostUnload);
      window.removeEventListener('pagehide', this.#boundOnHostUnload);
      this.#boundOnHostUnload = null;
    }
    for (const entry of this.#entries.values()) {
      this.#closePopoutEntry(entry);
    }
    this.#entries.clear();
  }
}
