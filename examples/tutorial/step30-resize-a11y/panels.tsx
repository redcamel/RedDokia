import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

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

const wrapStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  overflow: 'auto',
  fontSize: 13
};

const cardStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12
};

export const RszStreamMonitorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 30 · 120fps Direct-DOM Resize &amp; A11y</div>
    <div style={cardStyle}>
      Live <code>onViewResize</code> DOM Stream:<br />
      <span ref={bindStreamSpan} style={{ color: 'var(--rd-accent)', fontWeight: 700 }}>
        Drag any sash or use keyboard arrows...
      </span>
    </div>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.45 }}>
      Updates <code>HTMLSpanElement.textContent</code> directly without React <code>setState</code> (0 heap re-renders during drag). Committed size: {Math.round(width)} × {Math.round(height)} px.
    </div>
  </div>
);

export const RszA11yTopPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={wrapStyle}>
    <strong>WAI-ARIA Keyboard Sash Navigation</strong>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.5 }}>
      • Press <code>Tab</code> to focus a <code>role=&quot;separator&quot;</code> Sash.<br />
      • Press <code>ArrowLeft</code> / <code>ArrowRight</code> or <code>ArrowUp</code> / <code>ArrowDown</code> to resize.<br />
      • Press <code>Enter</code> (or double-click Sash) to equalize split siblings!
    </div>
  </div>
);

export const RszA11yBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={wrapStyle}>
    <strong>2D Corner Sash &amp; Equalize</strong>
    <button
      type="button"
      style={{ ...cardStyle, cursor: 'pointer', color: 'var(--rd-text-main)', fontWeight: 600, textAlign: 'left' }}
      onClick={() => controller.equalizeSplit('rsz-right-col')}
    >
      equalizeSplit(&apos;rsz-right-col&apos;)
    </button>
  </div>
);
