import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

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
  lineHeight: 1.6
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
  fontSize: 13,
  fontWeight: 600,
  textAlign: 'left'
};

export const PopControlPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => {
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div style={wrapStyle}>
      <div style={titleStyle}>Step 24 · Multi-Monitor Popout Portal</div>
      <div style={bodyStyle}>
        Detach tabs into native OS browser windows via <code style={inlineCodeStyle}>window.open</code> React Portals without unmounting state.
      </div>
      <button
        type="button"
        style={{ ...btnStyle, background: 'var(--rd-accent)', borderColor: 'var(--rd-accent)', color: '#ffffff' }}
        onClick={() => controller.popoutView('pop-monitor-a', { width: 540, height: 380 })}
      >
        popoutView(&apos;pop-monitor-a&apos;, &#123; width: 540, height: 380 &#125;)
      </button>
      <button
        type="button"
        style={btnStyle}
        onClick={() => controller.popoutGroup('pop-side-group', { width: 620, height: 420 })}
      >
        popoutGroup(&apos;pop-side-group&apos;, &#123; width: 620, height: 420 &#125;)
      </button>
      <button
        type="button"
        style={btnStyle}
        onClick={() => controller.dockBackPopoutView('pop-monitor-a')}
      >
        dockBackPopoutView(&apos;pop-monitor-a&apos;)
      </button>
      <div style={cardStyle}>
        Popped-out views: [{popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]
      </div>
    </div>
  );
};

export const PopMonitorAPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [count, setCount] = useState(1);
  return (
    <div style={wrapStyle}>
      <strong style={subHeadingStyle}>Monitor A · Stateful Counter</strong>
      <div style={cardStyle}>Live Counter: <strong>{count}</strong></div>
      <button type="button" style={btnStyle} onClick={() => setCount(c => c + 1)}>
        Increment (+1) — Preserved Across OS Window Portal
      </button>
    </div>
  );
};

export const PopMonitorBPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Monitor B · Secondary Feed</strong>
    <div style={bodyStyle}>
      Included when <code style={inlineCodeStyle}>popoutGroup(&apos;pop-side-group&apos;)</code> launches a multi-tab OS popout window.
    </div>
  </div>
);
