import { createSvgIconElement } from '../icons/svgRegistry';
import {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from '../styles/ensureRedDokiaStyles';
import type { RedDokiaPopoutWindow } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import { applyThemeCssVars, safeMoveElement } from './domUtils';

/** Built-in RedDokia SVG favicon used as fallback when neither `popoutFavicon` nor a host `<link rel*="icon">` is present. */
export const DEFAULT_REDDOKIA_POPOUT_FAVICON =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">' +
      '<defs>' +
      '<linearGradient id="d" x1="2" y1="8" x2="60" y2="62" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4A608A"/><stop offset="100%" stop-color="#2D3C59"/></linearGradient>' +
      '<linearGradient id="p" x1="26" y1="2" x2="62" y2="38" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FF4747"/><stop offset="100%" stop-color="#FD9466"/></linearGradient>' +
      '</defs>' +
      '<path d="M2 17C2 12.0294 6.02944 8 11 8H32V30C32 32.7614 34.2386 35 37 35H60V53C60 57.9706 55.9706 62 51 62H11C6.02944 62 2 57.9706 2 53V17Z" fill="url(#d)" stroke="#647EB0" stroke-width="3"/>' +
      '<path d="M13 42V51H22" stroke="#CBD5E1" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="23" y="5" width="38" height="38" rx="10.5" fill="#090C14" fill-opacity="0.5"/>' +
      '<rect x="26" y="2" width="36" height="36" rx="9.5" fill="url(#p)"/>' +
      '<rect x="27" y="3" width="34" height="34" rx="8.5" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="2"/>' +
      '<rect x="33.5" y="9.5" width="15.5" height="5" rx="2.5" fill="#FFFFFF" fill-opacity="0.95"/>' +
      '</svg>'
  );

/**
 * Resolves the pop-out window favicon strategy (Option A):
 * 1. Explicit `popoutFavicon` option (resolved against `baseHref`),
 * 2. Host document `<link rel*="icon">` links when present,
 * 3. Built-in `DEFAULT_REDDOKIA_POPOUT_FAVICON` fallback.
 */
/** @internal */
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
}

/**
 * Vanilla DOM manager for OS-level native browser pop-out windows (`window.open`).
 * Synchronizes `<style>` and `<link>` stylesheets into the child document and moves the persistent view `hostEl` across documents cleanly.
 *
 * @ko 별도 OS 브라우저 창(`window.open`)으로 분리된 팝아웃 윈도우를 관리하고 스타일시트 동기화 및 뷰 `hostEl` 이동/복귀를 처리하는 Vanilla DOM 매니저입니다.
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
        // Popup blocked (e.g. macOS Safari default policy): roll back immediately to prevent ghost views
        this.#store.redockPopoutGroup(activeViewId);
        return;
      }

      const doc = childWin.document;
      doc.head.innerHTML = '';
      doc.body.innerHTML = '';
      doc.body.style.margin = '0';
      doc.body.style.padding = '0';
      doc.body.style.overflow = 'hidden';
      doc.body.style.background = theme.shellBg || '#090b10';
      doc.body.style.color = theme.textMain || '#e2e8f0';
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

      let observer: MutationObserver | null = null;
      if (typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(() => {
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
        });
      }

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
      };
      this.#entries.set(popId, entry);

      childWin.addEventListener('beforeunload', onClosed);
      childWin.addEventListener('pagehide', onClosed);
      childWin.addEventListener('resize', onResize);
    }

    const { childWin, rootEl, tabListEl, actionsEl, bodyEl, mountedViewId } =
      entry;
    const doc = childWin.document;
    this.#syncPopoutFavicon(entry);
    doc.title = `${activeSchema?.title || activeViewId}${
      viewsList.length > 1 ? ` (+${viewsList.length - 1})` : ''
    } — RedDokia Pop-out`;

    applyThemeCssVars(rootEl, theme);

    const isEdgeOrigin = Boolean(p.originEdgeSlot);
    rootEl.classList.toggle('rd-popout--edge', isEdgeOrigin);

    // Sync pop-out tab bar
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

      const rawIcon = spec?.icon;
      if (
        typeof rawIcon === 'string' &&
        /^(https?:\/\/|\/|\.\/|\.\.\/|data:)/i.test(rawIcon)
      ) {
        const img = doc.createElement('img');
        try {
          img.src = new URL(rawIcon, window.location.href).href;
        } catch {
          img.src = rawIcon;
        }
        img.alt = '';
        img.className = 'rd-tab__icon rd-icon-img';
        img.draggable = false;
        tabDiv.appendChild(img);
      } else {
        const iconName =
          typeof rawIcon === 'string' && rawIcon ? rawIcon : 'AppWindow';
        const svg = createSvgIconElement(iconName, 'rd-tab__icon', doc);
        if (svg) tabDiv.appendChild(svg);
      }

      const titleSpan = doc.createElement('span');
      titleSpan.className = 'rd-tab__title';
      titleSpan.textContent = spec?.title || vid;
      tabDiv.appendChild(titleSpan);

      if (spec?.badge !== undefined && spec.badge !== '') {
        const badgeSpan = doc.createElement('span');
        badgeSpan.className = 'rd-tab-badge';
        badgeSpan.textContent = String(spec.badge);
        tabDiv.appendChild(badgeSpan);
      }

      const isClosable =
        !spec?.pinned &&
        (isEdgeOrigin ? spec?.closable === true : spec?.closable !== false);

      if (spec?.pinned) {
        const pinSvg = createSvgIconElement('Pin', 'rd-tab-pin-svg', doc);
        if (pinSvg) tabDiv.appendChild(pinSvg);
      } else if (spec?.dirty) {
        if (isClosable) {
          const dirtyBtn = doc.createElement('button');
          dirtyBtn.type = 'button';
          dirtyBtn.className = 'rd-tab__btn rd-tab__btn--dirty';
          dirtyBtn.title = localeStrings.dirtyClosableTooltip;
          const dot = doc.createElement('span');
          dot.className = 'rd-tab__dirty-dot';
          dirtyBtn.appendChild(dot);
          const xSvg = createSvgIconElement('X', 'rd-tab__dirty-close-icon', doc);
          if (xSvg) dirtyBtn.appendChild(xSvg);
          dirtyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.#store.requestCloseView(vid);
          });
          tabDiv.appendChild(dirtyBtn);
        } else {
          const dirtyDot = doc.createElement('span');
          dirtyDot.className = 'rd-tab__dirty-dot';
          dirtyDot.title = localeStrings.dirtyTooltip;
          tabDiv.appendChild(dirtyDot);
        }
      } else if (isClosable) {
        const closeTabBtn = doc.createElement('button');
        closeTabBtn.type = 'button';
        closeTabBtn.className = 'rd-tab__btn rd-tab__btn--close';
        closeTabBtn.title = localeStrings.closeTabTooltip;
        const xSvg = createSvgIconElement('X', 'rd-icon-xs', doc);
        if (xSvg) closeTabBtn.appendChild(xSvg);
        closeTabBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.#store.requestCloseView(vid);
        });
        tabDiv.appendChild(closeTabBtn);
      }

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

    // Sync pop-out actions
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

    // Mount active view hostEl into pop-out bodyEl
    if (mountedViewId && mountedViewId !== activeViewId) {
      const prevHost = this.#getOrCreateViewHost(mountedViewId);
      prevHost.style.display = 'none';
      this.#parkingFrameEl.appendChild(prevHost);
    }
    const activeHostEl = this.#getOrCreateViewHost(activeViewId);
    activeHostEl.style.display = 'flex';
    safeMoveElement(bodyEl, activeHostEl);
    entry.mountedViewId = activeViewId;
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
    const { observer, mountedViewId, childWin, resizeRafId, onResize, onClosed } = entry;
    observer?.disconnect();
    if (resizeRafId) {
      cancelAnimationFrame(resizeRafId);
      entry.resizeRafId = 0;
    }
    try {
      childWin.removeEventListener('beforeunload', onClosed);
      childWin.removeEventListener('pagehide', onClosed);
      childWin.removeEventListener('resize', onResize);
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
