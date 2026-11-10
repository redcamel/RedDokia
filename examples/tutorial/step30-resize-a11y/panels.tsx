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
  padding: 18,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  overflow: 'auto',
  fontSize: 14,
  lineHeight: 1.6
};

const titleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-accent-teal)'
};

const subHeadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.4,
  color: 'var(--rd-text-main)'
};

const bodyStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 14,
  lineHeight: 1.6,
  fontVariantNumeric: 'tabular-nums'
};

const inlineCodeStyle: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  padding: '2px 6px',
  borderRadius: 5,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)'
};

const cardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums'
};

const btnStyle: React.CSSProperties = {
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  fontWeight: 600,
  textAlign: 'left'
};

export const RszStreamMonitorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <div style={titleStyle}>Step 30 · 120fps Direct-DOM Resize &amp; A11y</div>
    <div style={cardStyle}>
      Live <code style={inlineCodeStyle}>onViewResize</code> DOM Stream:<br />
      <span ref={bindStreamSpan} style={{ color: 'var(--rd-accent)', fontWeight: 700, fontSize: 13 }}>
        Drag any sash or use keyboard arrows...
      </span>
    </div>
    <div style={bodyStyle}>
      Updates <code style={inlineCodeStyle}>HTMLSpanElement.textContent</code> directly without React <code style={inlineCodeStyle}>setState</code> (0 heap re-renders during drag). Committed size: <strong>{Math.round(width)} × {Math.round(height)} px</strong>.
    </div>
  </div>
);

export const RszA11yTopPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>WAI-ARIA Keyboard Sash Navigation</strong>
    <div style={bodyStyle}>
      • Press <code style={inlineCodeStyle}>Tab</code> to focus a <code style={inlineCodeStyle}>role=&quot;separator&quot;</code> Sash.<br />
      • Press <code style={inlineCodeStyle}>ArrowLeft</code> / <code style={inlineCodeStyle}>ArrowRight</code> or <code style={inlineCodeStyle}>ArrowUp</code> / <code style={inlineCodeStyle}>ArrowDown</code> to resize.<br />
      • Press <code style={inlineCodeStyle}>Enter</code> (or double-click Sash) to equalize split siblings!
    </div>
  </div>
);

export const RszA11yBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>2D Corner Sash &amp; Equalize</strong>
    <button
      type="button"
      style={btnStyle}
      onClick={() => controller.equalizeSplit('rsz-right-col')}
    >
      equalizeSplit(&apos;rsz-right-col&apos;)
    </button>
  </div>
);
