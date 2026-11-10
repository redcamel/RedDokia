import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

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

const btnStyle: React.CSSProperties = {
  padding: '7px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600,
  textAlign: 'left'
};

export const PopControlPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => {
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div style={wrapStyle}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 24 · Multi-Monitor Popout Portal</div>
      <div style={{ color: 'var(--rd-text-muted)', fontSize: 12, lineHeight: 1.45 }}>
        Detach tabs into native OS browser windows via <code>window.open</code> React Portals without unmounting state.
      </div>
      <button
        type="button"
        style={{ ...btnStyle, background: 'var(--rd-accent)', borderColor: 'var(--rd-accent)', color: '#fff' }}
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
      <strong>Monitor A · Stateful Counter</strong>
      <div style={cardStyle}>Live Counter: <strong>{count}</strong></div>
      <button type="button" style={btnStyle} onClick={() => setCount(c => c + 1)}>
        Increment (+1) — Preserved Across OS Window Portal
      </button>
    </div>
  );
};

export const PopMonitorBPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={wrapStyle}>
    <strong>Monitor B · Secondary Feed</strong>
    <div style={{ color: 'var(--rd-text-muted)', fontSize: 12 }}>
      Included when <code>popoutGroup(&apos;pop-side-group&apos;)</code> launches a multi-tab OS popout window.
    </div>
  </div>
);
