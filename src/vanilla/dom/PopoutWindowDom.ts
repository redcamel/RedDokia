import { createSvgIconElement } from '../../core/icons/svgRegistry';
import type { RedDokiaPopoutWindow } from '../../core/types';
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
  private store: RedDokiaStore;
  private getOrCreateViewHost: (viewId: string) => HTMLElement;
  private parkingFrameEl: HTMLElement;

  private entries: Map<string, PopoutWindowDomEntry> = new Map();

  constructor(
    store: RedDokiaStore,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    parkingFrameEl: HTMLElement
  ) {
    this.store = store;
    this.getOrCreateViewHost = getOrCreateViewHost;
    this.parkingFrameEl = parkingFrameEl;
  }

  public sync(): void {
    if (typeof window === 'undefined') return;

    const popouts = this.store.popoutWindows;
    const activeIds = new Set<string>();

    for (let i = 0; i < popouts.length; i++) {
      const p = popouts[i];
      const popId = p.id || p.viewId;
      activeIds.add(popId);
      this.syncSinglePopout(popId, p);
    }

    for (const [popId, entry] of this.entries.entries()) {
      if (!activeIds.has(popId)) {
        this.closePopoutEntry(entry);
        this.entries.delete(popId);
      }
    }
  }

  private syncSinglePopout(popId: string, p: RedDokiaPopoutWindow): void {
    const viewsList = p.views && p.views.length > 0 ? p.views : [p.viewId];
    const activeViewId = viewsList.includes(p.viewId) ? p.viewId : viewsList[0];
    const viewsMap = this.store.getViewsMap();
    const localeStrings = this.store.getLocaleStrings();
    const theme = this.store.getActiveTheme();
    const activeSpec = viewsMap.get(activeViewId);

    let entry = this.entries.get(popId);
    if (!entry || entry.childWin.closed) {
      const features = `width=${p.width || 760},height=${
        p.height || 540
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
        doc.head
          .querySelectorAll('[data-rd-synced-style]')
          .forEach((n) => n.remove());
        const headNodes = document.head.querySelectorAll(
          'style, link[rel="stylesheet"]'
        );
        headNodes.forEach((node) => {
          const clone = node.cloneNode(true) as HTMLElement;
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
      rootEl.className = 'reddokia-root';
      rootEl.style.width = '100vw';
      rootEl.style.height = '100vh';
      rootEl.style.display = 'flex';
      rootEl.style.flexDirection = 'column';

      const headerEl = doc.createElement('div');
      headerEl.className = 'rd-group-header';
      headerEl.style.height = '34px';
      headerEl.style.flexShrink = '0';

      const tabListEl = doc.createElement('div');
      tabListEl.className = 'rd-tab-list';
      tabListEl.setAttribute('role', 'tablist');
      tabListEl.style.flex = '1';
      headerEl.appendChild(tabListEl);

      const actionsEl = doc.createElement('div');
      actionsEl.className = 'rd-group-actions';
      headerEl.appendChild(actionsEl);

      const bodyEl = doc.createElement('div');
      bodyEl.style.flex = '1';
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
      this.entries.set(popId, entry);

      childWin.addEventListener('beforeunload', () => {
        if (entry?.mountedViewId) {
          const hostEl = this.getOrCreateViewHost(entry.mountedViewId);
          hostEl.style.display = 'none';
          this.parkingFrameEl.appendChild(hostEl);
        }
        entry?.observer?.disconnect();
        this.entries.delete(popId);
        this.store.recallPopoutView(activeViewId);
      });
    }

    const doc = entry.childWin.document;
    doc.title = `${activeSpec?.title || activeViewId}${
      viewsList.length > 1 ? ` (+${viewsList.length - 1})` : ''
    } — RedDokia Pop-out`;

    applyThemeCssVars(entry.rootEl, theme);

    // Sync pop-out tab bar
    entry.tabListEl.innerHTML = '';
    for (let idx = 0; idx < viewsList.length; idx++) {
      const vid = viewsList[idx];
      const spec = viewsMap.get(vid);
      const isAct = vid === activeViewId;

      const tabDiv = doc.createElement('div');
      tabDiv.setAttribute('role', 'tab');
      tabDiv.setAttribute('aria-selected', String(isAct));
      tabDiv.tabIndex = isAct ? 0 : -1;
      tabDiv.className = `rd-tab${isAct ? ' active' : ''}`;

      if (typeof spec?.icon === 'string') {
        const svg = createSvgIconElement(spec.icon, 'rd-tab-svg-icon', doc);
        if (svg) tabDiv.appendChild(svg);
      }

      const titleSpan = doc.createElement('span');
      titleSpan.className = 'rd-tab-title';
      titleSpan.textContent = spec?.title || vid;
      tabDiv.appendChild(titleSpan);

      if (viewsList.length > 1) {
        const recallTabBtn = doc.createElement('button');
        recallTabBtn.type = 'button';
        recallTabBtn.className = 'rd-tab-close';
        recallTabBtn.title = localeStrings.dockBackToMainWindow;
        const xSvg = createSvgIconElement('X', 'rd-tab-close-svg', doc);
        if (xSvg) recallTabBtn.appendChild(xSvg);
        recallTabBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.store.recallSingleViewFromPopout(popId, vid);
        });
        tabDiv.appendChild(recallTabBtn);
      }

      tabDiv.addEventListener('click', () => {
        this.store.activatePopoutTab(popId, vid);
      });
      tabDiv.addEventListener('auxclick', (e) => {
        if (e.button === 1 && viewsList.length > 1) {
          e.preventDefault();
          e.stopPropagation();
          this.store.recallSingleViewFromPopout(popId, vid);
        }
      });
      tabDiv.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const step = e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + viewsList.length) % viewsList.length;
          this.store.activatePopoutTab(popId, viewsList[nextIdx]);
        } else if (e.key === 'Delete' && viewsList.length > 1) {
          e.preventDefault();
          this.store.recallSingleViewFromPopout(popId, vid);
        }
      });

      entry.tabListEl.appendChild(tabDiv);
    }

    // Sync pop-out actions
    entry.actionsEl.innerHTML = '';
    const dockBackBtn = doc.createElement('button');
    dockBackBtn.type = 'button';
    dockBackBtn.className = 'rd-top-btn active';
    const laySvg = createSvgIconElement('Layout', 'rd-top-svg-icon', doc);
    if (laySvg) dockBackBtn.appendChild(laySvg);
    const span = doc.createElement('span');
    span.textContent = localeStrings.dockBackToMainWindow;
    dockBackBtn.appendChild(span);
    dockBackBtn.addEventListener('click', () => {
      this.store.recallPopoutView(activeViewId);
    });
    entry.actionsEl.appendChild(dockBackBtn);

    // Mount active view hostEl into pop-out bodyEl
    if (entry.mountedViewId && entry.mountedViewId !== activeViewId) {
      const prevHost = this.getOrCreateViewHost(entry.mountedViewId);
      prevHost.style.display = 'none';
      this.parkingFrameEl.appendChild(prevHost);
    }
    const activeHostEl = this.getOrCreateViewHost(activeViewId);
    activeHostEl.style.display = 'block';
    safeMoveElement(entry.bodyEl, activeHostEl);
    entry.mountedViewId = activeViewId;
  }

  private closePopoutEntry(entry: PopoutWindowDomEntry): void {
    entry.observer?.disconnect();
    if (entry.mountedViewId) {
      const hostEl = this.getOrCreateViewHost(entry.mountedViewId);
      hostEl.style.display = 'none';
      this.parkingFrameEl.appendChild(hostEl);
      entry.mountedViewId = null;
    }
    if (!entry.childWin.closed) {
      try {
        entry.childWin.close();
      } catch {
        // Ignore cross-window close errors
      }
    }
  }

  public destroy(): void {
    for (const entry of this.entries.values()) {
      this.closePopoutEntry(entry);
    }
    this.entries.clear();
  }
}
