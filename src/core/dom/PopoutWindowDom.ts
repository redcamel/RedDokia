import { createSvgIconElement } from '../icons/svgRegistry';
import {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from '../styles/ensureRedDokiaStyles';
import type { RedDokiaPopoutWindow } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import { applyThemeCssVars, safeMoveElement } from './domUtils';

interface PopoutWindowDomEntry {
  popId: string;
  childWin: Window;
  rootEl: HTMLDivElement;
  tabListEl: HTMLDivElement;
  actionsEl: HTMLDivElement;
  bodyEl: HTMLDivElement;
  observer: MutationObserver | null;
  mountedViewId: string | null;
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

  constructor(
    store: RedDokiaStore,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    parkingFrameEl: HTMLElement
  ) {
    this.#store = store;
    this.#getOrCreateViewHost = getOrCreateViewHost;
    this.#parkingFrameEl = parkingFrameEl;
  }

  public sync(): void {
    if (typeof window === 'undefined') return;

    const { popoutWindows } = this.#store;
    const activeIds = new Set<string>();

    for (let i = 0; i < popoutWindows.length; i++) {
      const p = popoutsItem(popoutWindows[i]);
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
    const activeSpec = viewsMap.get(activeViewId);

    let entry = this.#entries.get(popId);
    if (!entry || entry.childWin.closed) {
      const features = `width=${width || 760},height=${
        height || 540
      },menubar=no,toolbar=no,location=no,status=no,resizable=yes`;
      const childWin = window.open('', `reddokia_popout_${popId}`, features);
      if (!childWin) return;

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
        ensureRedDokiaStyles(doc);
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
          }
          clone.setAttribute('data-rd-synced-style', 'true');
          doc.head.appendChild(clone);
        });
      };
      syncStyles();

      let observer: MutationObserver | null = null;
      if (typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(() => syncStyles());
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
      titleWrapEl.className =
        'rd-popout__title-wrap rd-popout__title-wrap--tabs';

      const popoutPill = doc.createElement('span');
      popoutPill.className =
        'rd-mode-pill rd-popout__badge rd-popout__badge--tabs';
      popoutPill.textContent = 'POP-OUT';
      titleWrapEl.appendChild(popoutPill);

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

      entry = {
        popId,
        childWin,
        rootEl,
        tabListEl,
        actionsEl,
        bodyEl,
        observer,
        mountedViewId: null,
      };
      this.#entries.set(popId, entry);

      childWin.addEventListener('beforeunload', () => {
        if (entry?.mountedViewId) {
          const hostEl = this.#getOrCreateViewHost(entry.mountedViewId);
          hostEl.style.display = 'none';
          this.#parkingFrameEl.appendChild(hostEl);
        }
        entry?.observer?.disconnect();
        this.#entries.delete(popId);
        this.#store.recallPopoutView(activeViewId);
      });
    }

    const { childWin, rootEl, tabListEl, actionsEl, bodyEl, mountedViewId } =
      entry;
    const doc = childWin.document;
    doc.title = `${activeSpec?.title || activeViewId}${
      viewsList.length > 1 ? ` (+${viewsList.length - 1})` : ''
    } — RedDokia Pop-out`;

    applyThemeCssVars(rootEl, theme);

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
        isAct ? 'rd-tab--active active' : '',
        spec?.pinned ? 'pinned' : '',
        spec?.preview ? 'preview' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const iconName =
        typeof spec?.icon === 'string' && spec.icon ? spec.icon : 'AppWindow';
      const svg = createSvgIconElement(
        iconName,
        'rd-tab__icon rd-tab-svg-icon',
        doc
      );
      if (svg) tabDiv.appendChild(svg);

      const titleSpan = doc.createElement('span');
      titleSpan.className = `rd-tab__title rd-tab-title${
        spec?.preview ? ' rd-tab__title--preview' : ''
      }`;
      titleSpan.textContent = spec?.title || vid;
      tabDiv.appendChild(titleSpan);

      if (spec?.badge !== undefined && spec.badge !== '') {
        const badgeSpan = doc.createElement('span');
        badgeSpan.className = 'rd-tab-badge';
        badgeSpan.textContent = String(spec.badge);
        tabDiv.appendChild(badgeSpan);
      }

      if (spec?.dirty) {
        const dirtyDot = doc.createElement('span');
        dirtyDot.className = 'rd-tab-dirty-dot';
        dirtyDot.title = 'Unsaved changes';
        tabDiv.appendChild(dirtyDot);
      }

      if (spec?.pinned) {
        const pinSvg = createSvgIconElement('Pin', 'rd-tab-pin-svg', doc);
        if (pinSvg) tabDiv.appendChild(pinSvg);
      }

      if (viewsList.length > 1) {
        const recallTabBtn = doc.createElement('button');
        recallTabBtn.type = 'button';
        recallTabBtn.className = 'rd-tab__btn rd-tab-close';
        recallTabBtn.title = localeStrings.dockBackToMainWindow;
        const xSvg = createSvgIconElement(
          'X',
          'rd-icon-xs rd-tab-close-svg',
          doc
        );
        if (xSvg) recallTabBtn.appendChild(xSvg);
        recallTabBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.#store.recallSingleViewFromPopout(vid);
        });
        tabDiv.appendChild(recallTabBtn);
      }

      tabDiv.addEventListener('click', () => {
        this.#store.activatePopoutTab(popId, vid);
      });
      tabDiv.addEventListener('auxclick', (e) => {
        if (e.button === 1 && viewsList.length > 1) {
          e.preventDefault();
          e.stopPropagation();
          this.#store.recallSingleViewFromPopout(vid);
        }
      });
      tabDiv.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const step = e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + viewsList.length) % viewsList.length;
          this.#store.activatePopoutTab(popId, viewsList[nextIdx]);
        } else if (e.key === 'Delete' && viewsList.length > 1) {
          e.preventDefault();
          this.#store.recallSingleViewFromPopout(vid);
        }
      });

      tabListEl.appendChild(tabDiv);
    }

    // Sync pop-out actions
    actionsEl.innerHTML = '';
    const dockBackBtn = doc.createElement('button');
    dockBackBtn.type = 'button';
    dockBackBtn.className = 'rd-popout__dock-btn';
    const laySvg = createSvgIconElement('Layout', 'rd-icon-xs', doc);
    if (laySvg) dockBackBtn.appendChild(laySvg);
    const span = doc.createElement('span');
    span.textContent = localeStrings.dockBackToMainWindow;
    dockBackBtn.appendChild(span);
    dockBackBtn.addEventListener('click', () => {
      this.#store.recallPopoutView(activeViewId);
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

  #closePopoutEntry(entry: PopoutWindowDomEntry): void {
    const { observer, mountedViewId, childWin } = entry;
    observer?.disconnect();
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
    for (const entry of this.#entries.values()) {
      this.#closePopoutEntry(entry);
    }
    this.#entries.clear();
  }
}

function popoutsItem(p: RedDokiaPopoutWindow): RedDokiaPopoutWindow {
  return p;
}
