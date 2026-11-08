import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type {
  RedDokiaLocaleStrings,
  RedDokiaPopoutWindow,
  RedDokiaTheme
} from '../types';
import { ViewIcon } from './ViewIcon';

export interface PopoutWindowPortalProps {
  popout: RedDokiaPopoutWindow;
  title: string;
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  activeTheme: RedDokiaTheme;
  rootCssVars: React.CSSProperties;
  localeStrings?: RedDokiaLocaleStrings;
  onDockBack: (viewId: string) => void;
  onPopoutResize: (viewId: string, width: number, height: number) => void;
  children: (dimensions: { width: number; height: number }) => React.ReactNode;
}

/**
 * SPEC 20: 멀티 모니터 분리를 위한 네이티브 브라우저 팝아웃 윈도우(`window.open` + `createPortal`)
 */
export const PopoutWindowPortal: React.FC<PopoutWindowPortalProps> = ({
  popout,
  title,
  icon,
  activeTheme,
  rootCssVars,
  localeStrings,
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
      onDockBack(popout.viewId);
      return;
    }

    const doc = win.document;
    doc.title = `${title} — RedDokia Pop-out`;
    doc.body.style.margin = '0';
    doc.body.style.height = '100vh';
    doc.body.style.overflow = 'hidden';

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
      className="reddokia-root rd-workbench"
    >
      <header className="ws-themed-tabbar rd-popout__header">
        <div className="rd-popout__title-wrap">
          <span className="rd-popout__badge">POP-OUT</span>
          <ViewIcon
            name={icon}
            className="rd-icon-sm rd-icon-accent"
          />
          <span className="rd-popout__title">{title}</span>
        </div>
        <button
          type="button"
          onClick={() => onDockBack(popout.viewId)}
          className="rd-popout__dock-btn"
        >
          {localeStrings?.dockBackToMainWindow || 'Dock Back to Main Window'}
        </button>
      </header>
      <div className="ws-themed-editor rd-popout__body">
        {children(size)}
      </div>
    </div>,
    containerEl
  );
};
