import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { RedDokiaPopoutWindow, RedDokiaTheme } from '../types';
import { ViewIcon } from './ViewIcon';

export interface PopoutWindowPortalProps {
  popout: RedDokiaPopoutWindow;
  title: string;
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  activeTheme: RedDokiaTheme;
  rootCssVars: React.CSSProperties;
  onDockBack: (viewId: string) => void;
  onPopoutResize: (viewId: string, width: number, height: number) => void;
  children: (dimensions: { width: number; height: number }) => React.ReactNode;
}

/**
 * SPEC 20: 멀티 모니터 분리를 위한 네이티브 브라우저 팝아웃 윈도우(`window.open` + `createPortal`)
 * - 부모 문서의 스타일시트 및 `data-reddokia-theme` / `--rd-*` CSS 변수를 실시간 미러링합니다.
 * - 팝아웃 창이 닫히면(`beforeunload`) 자동으로 메인 워크벤치 그리드로 재도킹됩니다.
 */
export const PopoutWindowPortal: React.FC<PopoutWindowPortalProps> = ({
  popout,
  title,
  icon,
  activeTheme,
  rootCssVars,
  onDockBack,
  onPopoutResize,
  children
}) => {
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);
  const [childWin, setChildWin] = useState<Window | null>(null);
  const [size, setSize] = useState({
    width: popout.width,
    height: Math.max(120, popout.height - 36)
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const features = `popup=yes,width=${popout.width},height=${popout.height},menubar=no,toolbar=no,location=no,status=no`;
    const win = window.open('', `reddokia-popout-${popout.viewId}`, features);

    if (!win) {
      // 팝업 차단기 등에 의해 열리지 못한 경우 즉시 메인 그리드로 복귀
      onDockBack(popout.viewId);
      return;
    }

    const doc = win.document;
    doc.title = `${title} — RedDokia Pop-out`;
    doc.body.style.margin = '0';
    doc.body.style.height = '100vh';
    doc.body.style.overflow = 'hidden';

    // 부모 창의 <style> 및 <link rel="stylesheet"> 복제
    const headNodes = document.head.querySelectorAll(
      'style, link[rel="stylesheet"]'
    );
    headNodes.forEach(node => {
      doc.head.appendChild(node.cloneNode(true));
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
      const h = Math.max(80, Math.floor(win.innerHeight - 36));
      setSize({ width: w, height: h });
      onPopoutResize(popout.viewId, w, h);
    };

    handleResize();
    win.addEventListener('resize', handleResize);

    let closedByParent = false;
    const handleUnload = () => {
      if (!closedByParent) {
        onDockBack(popout.viewId);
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
      win.removeEventListener('resize', handleResize);
      win.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('beforeunload', handleParentUnload);
      if (!win.closed) {
        win.close();
      }
    };
  }, [popout.viewId]);

  useEffect(() => {
    if (!childWin || childWin.closed) return;
    childWin.document.title = `${title} — RedDokia Pop-out`;
  }, [childWin, title]);

  if (!containerEl) return null;

  return createPortal(
    <div
      data-reddokia-theme={activeTheme.id}
      style={rootCssVars}
      className="reddokia-root w-full h-full flex flex-col overflow-hidden select-none font-sans"
    >
      <header className="ws-themed-tabbar h-9 px-3 border-b flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-1.5 py-0.5 rounded bg-[var(--rd-accent-teal)]/20 text-[var(--rd-accent-teal)] font-mono text-[9px] font-bold shrink-0">
            POP-OUT
          </span>
          <ViewIcon
            name={icon}
            className="w-3.5 h-3.5 text-[var(--rd-accent)] shrink-0"
          />
          <span className="text-xs font-semibold truncate">{title}</span>
        </div>
        <button
          type="button"
          onClick={() => onDockBack(popout.viewId)}
          className="px-2.5 py-1 rounded bg-[var(--rd-accent)] hover:opacity-90 text-white font-mono text-[10px] font-semibold transition-opacity shrink-0"
        >
          Dock Back to Main Window
        </button>
      </header>
      <div className="ws-themed-editor flex-1 relative overflow-hidden">
        {children(size)}
      </div>
    </div>,
    containerEl
  );
};
