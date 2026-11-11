import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

let streamSpanEl: HTMLSpanElement | null = null;
let resizeTickCount = 0;

function bindStreamSpan(el: HTMLSpanElement | null): void {
  streamSpanEl = el;
}

export function writeResizeStreamDom(viewId: string, w: number, h: number): void {
  resizeTickCount += 1;
  if (streamSpanEl !== null) {
    streamSpanEl.textContent = `#${resizeTickCount} · ${viewId} → ${w | 0} × ${h | 0} px`;
  }
}

const streamSpanStyle: React.CSSProperties = {
  color: 'var(--rd-accent)',
  fontWeight: 700,
  fontSize: 13
};

const leftAlignMonoBtn: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  textAlign: 'left'
};

export const RszStreamMonitorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root">
    <div className="rd-panel-title rd-panel-title--teal">Step 30 · 120fps Direct-DOM Resize &amp; A11y</div>
    <div className="rd-panel-mono-card">
      Live <code className="rd-panel-inline-code">onViewResize</code> DOM Stream:<br />
      <span ref={bindStreamSpan} style={streamSpanStyle}>
        Drag any sash or use keyboard arrows...
      </span>
    </div>
    <div className="rd-panel-body">
      Updates <code className="rd-panel-inline-code">HTMLSpanElement.textContent</code> directly without React <code className="rd-panel-inline-code">setState</code> (0 heap re-renders during drag). Committed size: <strong>{Math.round(width)} × {Math.round(height)} px</strong>.
    </div>
  </div>
);

export const RszA11yTopPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">WAI-ARIA Keyboard Sash Navigation</strong>
    <div className="rd-panel-body">
      • Press <code className="rd-panel-inline-code">Tab</code> to focus a <code className="rd-panel-inline-code">role=&quot;separator&quot;</code> Sash.<br />
      • Press <code className="rd-panel-inline-code">ArrowLeft</code> / <code className="rd-panel-inline-code">ArrowRight</code> or <code className="rd-panel-inline-code">ArrowUp</code> / <code className="rd-panel-inline-code">ArrowDown</code> to resize.<br />
      • Press <code className="rd-panel-inline-code">Enter</code> (or double-click Sash) to equalize split siblings!
    </div>
  </div>
);

export const RszA11yBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">2D Corner Sash &amp; Equalize</strong>
    <button
      type="button"
      style={leftAlignMonoBtn}
      onClick={() => controller.equalizeSplit('rsz-right-col')}
    >
      equalizeSplit(&apos;rsz-right-col&apos;)
    </button>
  </div>
);
