import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AppWindow, Pin, X } from 'lucide-react';
import type {
  RedDokiaLocaleStrings,
  RedDokiaPopoutWindow,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../../core/types';
import { syncTabListScrollIndicators } from '../../core/tabScrollErgonomics';
import { TAB_HEADER_HEIGHT } from '../../core/geometrySolver';
import { ViewIcon } from './ViewIcon';

/**
 * Props for the {@link PopoutWindowPortal} component.
 * @ko {@link PopoutWindowPortal} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface PopoutWindowPortalProps {
  popout: RedDokiaPopoutWindow;
  title: string;
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  views?: Record<string, RedDokiaViewSpec>;
  activeTheme: RedDokiaTheme;
  rootCssVars: React.CSSProperties;
  localeStrings?: RedDokiaLocaleStrings;
  /**
   * Persistent view host DOM node moved directly into the child browser window to preserve component state without unmounting.
   * @ko 언마운트 없이 컴포넌트 상태를 보존하기 위해 자식 브라우저 창으로 직접 이동(adopt)되는 영속 뷰 호스트 DOM 노드입니다.
   */
  viewHostEl?: HTMLElement | null;
  /**
   * Hidden or main-window parking container where `viewHostEl` is returned when switching tabs or closing the pop-out window.
   * @ko 탭 전환 또는 팝아웃 창 종료 시 `viewHostEl`을 안전하게 되돌려 보관할 메인 창 측 파킹 컨테이너 엘리먼트입니다.
   */
  fallbackFrameEl?: HTMLElement | null;
  onActivateTab?: (currentRepViewId: string, nextViewId: string) => void;
  onDockBack: (viewId: string) => void;
  onDockBackSingleTab?: (viewId: string) => void;
  onPopoutResize: (viewId: string, width: number, height: number) => void;
}

/**
 * Opens and manages an external browser pop-out window via `window.open` and React Portal while keeping persistent view DOM nodes alive.
 * @ko `window.open`과 React 포털을 통해 별도 OS 브라우저 팝아웃 창을 열고 영속 뷰 호스트 DOM 노드를 언마운트 없이 호스팅하는 컴포넌트입니다.
 *
 * @remarks
 * Mirrors `<style>` and `<link rel="stylesheet">` tags from the parent document into the child window via `MutationObserver`, synchronizes theme CSS variables, and returns the adopted `viewHostEl` back to the main document before window teardown.
 * @ko @remarks
 * `MutationObserver`로 부모 문서의 `<style>` 및 스타일시트 링크를 자식 창 `<head>`에 실시간 동기화하며, 창이 닫히기 전에 이동된 `viewHostEl`을 메인 문서의 파킹 컨테이너로 복귀시켜 상태를 보존합니다.
 *
 * @param props - Pop-out descriptor, theme tokens, persistent DOM host refs, and dock-back/resize callbacks.
 * @ko @param props - 팝아웃 창 정보, 테마 CSS 변수, 영속 뷰 호스트 엘리먼트 및 복귀·리사이즈 콜백 속성입니다.
 * @returns React portal rendered into the child browser window, or `null` before window initialization.
 * @ko @returns 자식 브라우저 창 내부로 렌더링되는 React 포털을 반환하며, 초기화 전에는 `null`을 반환합니다.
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
  onPopoutResize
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

  // Return the previous active view host to the main-window parking frame before adopting the next tab.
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

    // Mirror parent <style> and stylesheet <link> mutations into the pop-out window head.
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
        className="rd-popout__header"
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
                    <span className="rd-popout__pin-badge">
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
        className="rd-popout__body"
      />
    </div>,
    containerEl
  );
};
