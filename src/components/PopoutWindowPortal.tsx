import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AppWindow, Pin, X } from 'lucide-react';
import type {
  RedDokiaLocaleStrings,
  RedDokiaPopoutWindow,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../types';
import { syncTabListScrollIndicators } from '../core/tabScrollErgonomics';
import { TAB_HEADER_HEIGHT } from '../core/geometrySolver';
import { ViewIcon } from './ViewIcon';

export interface PopoutWindowPortalProps {
  popout: RedDokiaPopoutWindow;
  title: string;
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  views?: Record<string, RedDokiaViewSpec>;
  activeTheme: RedDokiaTheme;
  rootCssVars: React.CSSProperties;
  localeStrings?: RedDokiaLocaleStrings;
  /** SPEC 58: Cross-Window Zero-Unmount를 위한 영구 뷰 DOM 호스트 엘리먼트 */
  viewHostEl?: HTMLElement | null;
  /** 팝아웃 종료 시 viewHostEl을 즉시 복귀시킬 메인 윈도우 프레임 엘리먼트 */
  fallbackFrameEl?: HTMLElement | null;
  onActivateTab?: (currentRepViewId: string, nextViewId: string) => void;
  onDockBack: (viewId: string) => void;
  onDockBackSingleTab?: (viewId: string) => void;
  onPopoutResize: (viewId: string, width: number, height: number) => void;
  children?: (dimensions: { width: number; height: number }) => React.ReactNode;
}

/**
 * SPEC 20, SPEC 58, SPEC 63, SPEC 65: 멀티 모니터 분리를 위한 Cross-Window Zero-Unmount 다중 탭 네이티브 브라우저 팝아웃 윈도우(`window.open` + 영구 DOM 호스트 이관)
 */
export const PopoutWindowPortal: React.FC<PopoutWindowPortalProps> = ({
  popout,
  title,
  icon,
  views,
  activeTheme,
  rootCssVars,
  localeStrings,
  viewHostEl,
  fallbackFrameEl,
  onActivateTab,
  onDockBack,
  onDockBackSingleTab,
  onPopoutResize,
  children
}) => {
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);
  const [childWin, setChildWin] = useState<Window | null>(null);
  const bodyElRef = useRef<HTMLDivElement | null>(null);
  const latestViewIdRef = useRef(popout.viewId);
  latestViewIdRef.current = popout.viewId;
  const latestHostRef = useRef<{
    host: HTMLElement | null | undefined;
    fallback: HTMLElement | null | undefined;
  }>({ host: viewHostEl, fallback: fallbackFrameEl });

  const windowKey =
    popout.id ||
    (popout.views && popout.views.length > 0 ? popout.views[0] : popout.viewId);

  const [size, setSize] = useState({
    width: popout.width,
    height: Math.max(120, popout.height - TAB_HEADER_HEIGHT)
  });

  // 다중 탭 팝아웃 창 내에서 활성 탭(viewHostEl) 변경 시 이전 탭 호스트는 메인 프레임으로 복귀시키고 새 탭 호스트를 장착
  useEffect(() => {
    const prev = latestHostRef.current;
    if (
      prev.host &&
      prev.host !== viewHostEl &&
      prev.fallback &&
      prev.host.parentNode !== prev.fallback
    ) {
      try {
        prev.fallback.appendChild(prev.host);
      } catch {
        // Ignore cross-document adoption edge errors
      }
    }
    latestHostRef.current = { host: viewHostEl, fallback: fallbackFrameEl };
    if (bodyElRef.current && viewHostEl && viewHostEl.parentNode !== bodyElRef.current) {
      bodyElRef.current.appendChild(viewHostEl);
    }
  }, [viewHostEl, fallbackFrameEl]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const features = `popup=yes,width=${popout.width},height=${popout.height},menubar=no,toolbar=no,location=no,status=no`;
    const win = window.open('', `reddokia-popout-${windowKey}`, features);

    if (!win) {
      onDockBack(latestViewIdRef.current);
      return;
    }

    const doc = win.document;
    doc.title = `${title} — RedDokia Pop-out`;
    doc.body.style.margin = '0';
    doc.body.style.height = '100vh';
    doc.body.style.overflow = 'hidden';

    const cloneMap = new WeakMap<Node, Node>();
    const isStyleNode = (node: Node): node is HTMLElement =>
      node.nodeType === Node.ELEMENT_NODE &&
      ((node as HTMLElement).tagName === 'STYLE' ||
        ((node as HTMLElement).tagName === 'LINK' &&
          (node as HTMLLinkElement).rel === 'stylesheet'));

    const syncStyleNode = (srcNode: Node) => {
      if (!isStyleNode(srcNode)) return;
      const existing = cloneMap.get(srcNode);
      if (existing && existing.parentNode === doc.head) {
        existing.textContent = srcNode.textContent;
        return;
      }
      const cloned = srcNode.cloneNode(true);
      cloneMap.set(srcNode, cloned);
      doc.head.appendChild(cloned);
    };

    const headNodes = document.head.querySelectorAll(
      'style, link[rel="stylesheet"]'
    );
    headNodes.forEach(node => {
      syncStyleNode(node);
    });

    // SPEC 48: 부모 document.head 동적 스타일(CSS-in-JS / HMR / Lazy chunk) 실시간 동기화 옵저버
    const headObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(mutations => {
            if (win.closed) return;
            for (let i = 0; i < mutations.length; i++) {
              const m = mutations[i];
              if (m.type === 'childList') {
                m.addedNodes.forEach(added => {
                  if (isStyleNode(added)) {
                    syncStyleNode(added);
                  } else if (
                    added.parentNode &&
                    isStyleNode(added.parentNode)
                  ) {
                    syncStyleNode(added.parentNode);
                  }
                });
                m.removedNodes.forEach(removed => {
                  const mapped = cloneMap.get(removed);
                  if (mapped && mapped.parentNode === doc.head) {
                    doc.head.removeChild(mapped);
                    cloneMap.delete(removed);
                  }
                });
              } else if (m.type === 'characterData') {
                if (m.target.parentNode && isStyleNode(m.target.parentNode)) {
                  syncStyleNode(m.target.parentNode);
                }
              }
            }
          })
        : null;

    headObserver?.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true
    });

    const mountNode = doc.createElement('div');
    mountNode.style.width = '100%';
    mountNode.style.height = '100%';
    doc.body.innerHTML = '';
    doc.body.appendChild(mountNode);

    setChildWin(win);
    setContainerEl(mountNode);

    const handleResize = () => {
      const w = Math.max(100, Math.floor(win.innerWidth));
      const h = Math.max(80, Math.floor(win.innerHeight - TAB_HEADER_HEIGHT));
      setSize({ width: w, height: h });
      onPopoutResize(latestViewIdRef.current, w, h);
    };

    handleResize();
    win.addEventListener('resize', handleResize);

    let closedByParent = false;
    const handleUnload = () => {
      if (!closedByParent) {
        onDockBack(latestViewIdRef.current);
      }
    };
    win.addEventListener('beforeunload', handleUnload);

    const handleParentUnload = () => {
      closedByParent = true;
      if (!win.closed) win.close();
    };
    window.addEventListener('beforeunload', handleParentUnload);

    return () => {
      closedByParent = true;
      headObserver?.disconnect();
      win.removeEventListener('resize', handleResize);
      win.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('beforeunload', handleParentUnload);
      // SPEC 58: 팝아웃 창을 닫기 직전에 영구 뷰 호스트 DOM을 메인 윈도우 프레임으로 안전하게 복귀
      const curHost = latestHostRef.current.host;
      const curFallback = latestHostRef.current.fallback;
      if (curHost && curFallback && curHost.parentNode !== curFallback) {
        try {
          curFallback.appendChild(curHost);
        } catch {
          // Ignore cross-document adoption edge errors
        }
      }
      if (!win.closed) {
        win.close();
      }
    };
  }, [windowKey]);

  useEffect(() => {
    if (!childWin || childWin.closed) return;
    childWin.document.title = `${title} — RedDokia Pop-out`;
  }, [childWin, title]);

  if (!containerEl) return null;

  const hasMultipleTabs = Boolean(popout.views && popout.views.length > 1);

  return createPortal(
    <div
      data-reddokia-theme={activeTheme.id}
      style={rootCssVars}
      className="reddokia-root rd-workbench"
    >
      <header
        onWheel={e => {
          const listEl = e.currentTarget.querySelector(
            '[role="tablist"]'
          ) as HTMLElement | null;
          if (listEl && e.deltaY !== 0) {
            listEl.scrollLeft += e.deltaY;
            syncTabListScrollIndicators(listEl);
          }
        }}
        className="ws-themed-tabbar rd-popout__header"
      >
        <div
          className={`rd-popout__title-wrap ${
            hasMultipleTabs ? 'rd-popout__title-wrap--tabs' : ''
          }`}
        >
          <span
            className={`rd-mode-pill rd-popout__badge ${
              hasMultipleTabs ? 'rd-popout__badge--tabs' : ''
            }`}
          >
            POP-OUT
          </span>
          {hasMultipleTabs && popout.views ? (
            <div
              ref={el => syncTabListScrollIndicators(el)}
              onScroll={e => syncTabListScrollIndicators(e.currentTarget)}
              role="tablist"
              aria-label={popout.id || popout.viewId}
              className="rd-tablist-scroll"
            >
              {popout.views.map((vId, idx) => {
                const vSpec = views?.[vId];
                const isAct = popout.viewId === vId;
                const isPreview = Boolean(vSpec?.preview);
                const tabCount = popout.views?.length || 0;
                return (
                  <div
                    key={vId}
                    role="tab"
                    tabIndex={isAct ? 0 : -1}
                    aria-selected={isAct}
                    data-reddokia-tab="true"
                    data-reddokia-tab-id={vId}
                    data-reddokia-preview={isPreview ? 'true' : undefined}
                    onPointerDown={e => {
                      if (e.button === 1 && onDockBackSingleTab) {
                        e.preventDefault();
                        e.stopPropagation();
                        onDockBackSingleTab(vId);
                      }
                    }}
                    onClick={() => onActivateTab?.(popout.viewId, vId)}
                    onKeyDown={e => {
                      if (!popout.views || tabCount === 0) return;
                      let nextIdx = -1;
                      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                        nextIdx = (idx + 1) % tabCount;
                      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                        nextIdx = (idx - 1 + tabCount) % tabCount;
                      } else if (e.key === 'Home') {
                        nextIdx = 0;
                      } else if (e.key === 'End') {
                        nextIdx = tabCount - 1;
                      } else if (e.key === 'Delete' && onDockBackSingleTab) {
                        e.preventDefault();
                        e.stopPropagation();
                        onDockBackSingleTab(vId);
                        return;
                      }
                      if (nextIdx !== -1) {
                        e.preventDefault();
                        e.stopPropagation();
                        const nextViewId = popout.views[nextIdx];
                        if (nextViewId) {
                          onActivateTab?.(popout.viewId, nextViewId);
                          const listEl = e.currentTarget.parentElement;
                          const nextEl = listEl?.querySelector(
                            `[data-reddokia-tab-id="${nextViewId}"]`
                          ) as HTMLElement | null;
                          nextEl?.focus();
                        }
                      }
                    }}
                    className={`rd-tab rd-tab--compact ${
                      isAct ? 'rd-tab--active' : ''
                    }`}
                  >
                    <ViewIcon
                      name={vSpec?.icon}
                      className="rd-tab__icon"
                    />
                    <span
                      className={`rd-tab__title rd-tab__title--float ${
                        isPreview ? 'rd-tab__title--preview' : ''
                      }`}
                    >
                      {vSpec?.title || vId}
                    </span>
                    {vSpec?.badge !== undefined && vSpec.badge !== '' && (
                      <span className="rd-tab-badge">
                        {vSpec.badge}
                      </span>
                    )}
                    {vSpec?.pinned && (
                      <span className="rd-tab__btn rd-tab__btn--pin">
                        <Pin className="rd-icon-xs" />
                      </span>
                    )}
                    {vSpec?.dirty && !onDockBackSingleTab && (
                      <span className="rd-tab__btn">
                        <span className="rd-tab__dirty-dot" />
                      </span>
                    )}
                    {onDockBackSingleTab && (
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          onDockBackSingleTab(vId);
                        }}
                        title={
                          localeStrings?.dockBackToMainWindow ||
                          '이 탭만 메인 창으로 복귀 (Dock Back Tab)'
                        }
                        className={`rd-tab__btn ${
                          vSpec?.dirty
                            ? 'rd-tab__btn--dirty'
                            : 'rd-tab__btn--close'
                        }`}
                      >
                        {vSpec?.dirty ? (
                          <>
                            <span className="rd-tab__dirty-dot" />
                            <X className="rd-tab__dirty-close-icon" />
                          </>
                        ) : (
                          <X className="rd-icon-sm" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            (() => {
              const singleSpec = views?.[popout.viewId];
              return (
                <>
                  <ViewIcon
                    name={icon}
                    className="rd-icon-sm rd-icon-accent"
                  />
                  <span
                    className={`rd-popout__title ${
                      singleSpec?.preview ? 'rd-tab__title--preview' : ''
                    }`}
                  >
                    {title}
                  </span>
                  {singleSpec?.badge !== undefined && singleSpec.badge !== '' && (
                    <span className="rd-tab-badge">
                      {singleSpec.badge}
                    </span>
                  )}
                  {singleSpec?.pinned && (
                    <span className="rd-tab__btn rd-tab__btn--pin">
                      <Pin className="rd-icon-xs" />
                    </span>
                  )}
                  {singleSpec?.dirty && (
                    <span className="rd-tab__dirty-dot" />
                  )}
                </>
              );
            })()
          )}
        </div>
        <button
          type="button"
          onClick={() => onDockBack(popout.viewId)}
          className="rd-popout__dock-btn"
        >
          <AppWindow className="rd-icon-xs" />
          <span>
            {localeStrings?.dockBackToMainWindow || 'Dock Back to Main Window'}
          </span>
        </button>
      </header>
      <div
        ref={bodyEl => {
          bodyElRef.current = bodyEl;
          if (bodyEl && viewHostEl && viewHostEl.parentNode !== bodyEl) {
            bodyEl.appendChild(viewHostEl);
          }
        }}
        className="ws-themed-editor rd-popout__body"
      >
        {children ? children(size) : null}
      </div>
    </div>,
    containerEl
  );
};
