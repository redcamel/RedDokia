import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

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
  ...panelStyles.btnMono,
  textAlign: 'left'
};

export const RszStreamMonitorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={panelStyles.root}>
    <div style={panelStyles.titleTeal}>Step 30 · 120fps Direct-DOM Resize &amp; A11y</div>
    <div style={panelStyles.monoCard}>
      Live <code style={panelStyles.inlineCode}>onViewResize</code> DOM Stream:<br />
      <span ref={bindStreamSpan} style={streamSpanStyle}>
        Drag any sash or use keyboard arrows...
      </span>
    </div>
    <div style={panelStyles.body}>
      Updates <code style={panelStyles.inlineCode}>HTMLSpanElement.textContent</code> directly without React <code style={panelStyles.inlineCode}>setState</code> (0 heap re-renders during drag). Committed size: <strong>{Math.round(width)} × {Math.round(height)} px</strong>.
    </div>
  </div>
);

export const RszA11yTopPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>WAI-ARIA Keyboard Sash Navigation</strong>
    <div style={panelStyles.body}>
      • Press <code style={panelStyles.inlineCode}>Tab</code> to focus a <code style={panelStyles.inlineCode}>role=&quot;separator&quot;</code> Sash.<br />
      • Press <code style={panelStyles.inlineCode}>ArrowLeft</code> / <code style={panelStyles.inlineCode}>ArrowRight</code> or <code style={panelStyles.inlineCode}>ArrowUp</code> / <code style={panelStyles.inlineCode}>ArrowDown</code> to resize.<br />
      • Press <code style={panelStyles.inlineCode}>Enter</code> (or double-click Sash) to equalize split siblings!
    </div>
  </div>
);

export const RszA11yBottomPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>2D Corner Sash &amp; Equalize</strong>
    <button
      type="button"
      style={leftAlignMonoBtn}
      onClick={() => controller.equalizeSplit('rsz-right-col')}
    >
      equalizeSplit(&apos;rsz-right-col&apos;)
    </button>
  </div>
);
