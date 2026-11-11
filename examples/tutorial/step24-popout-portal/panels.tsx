import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const leftBtnPrimary: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  textAlign: 'left'
};

const leftBtn: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  textAlign: 'left'
};

export const PopControlPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => {
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 24 · Multi-Monitor Popout Portal</div>
      <div className="rd-panel-body">
        Detach tabs into native OS browser windows via <code className="rd-panel-inline-code">window.open</code> React Portals without unmounting state.
      </div>
      <button
        type="button"
        style={leftBtnPrimary}
        onClick={() => controller.popoutView('pop-monitor-a', { width: 540, height: 380 })}
      >
        popoutView(&apos;pop-monitor-a&apos;, &#123; width: 540, height: 380 &#125;)
      </button>
      <button
        type="button"
        style={leftBtn}
        onClick={() => controller.popoutGroup('pop-side-group', { width: 620, height: 420 })}
      >
        popoutGroup(&apos;pop-side-group&apos;, &#123; width: 620, height: 420 &#125;)
      </button>
      <button
        type="button"
        style={leftBtn}
        onClick={() => controller.dockBackPopoutView('pop-monitor-a')}
      >
        dockBackPopoutView(&apos;pop-monitor-a&apos;)
      </button>
      <div className="rd-panel-mono-card">
        Popped-out views: [{popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]
      </div>
    </div>
  );
};

export const PopMonitorAPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [count, setCount] = useState(1);
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Monitor A · Stateful Counter</strong>
      <div className="rd-panel-mono-card">Live Counter: <strong>{count}</strong></div>
      <button type="button" style={leftBtn} onClick={() => setCount(c => c + 1)}>
        Increment (+1) — Preserved Across OS Window Portal
      </button>
    </div>
  );
};

export const PopMonitorBPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Monitor B · Secondary Feed</strong>
    <div className="rd-panel-body">
      Included when <code className="rd-panel-inline-code">popoutGroup(&apos;pop-side-group&apos;)</code> launches a multi-tab OS popout window.
    </div>
  </div>
);
