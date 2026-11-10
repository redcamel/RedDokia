import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const leftBtnPrimary: React.CSSProperties = {
  ...panelStyles.btnPrimary,
  textAlign: 'left'
};

const leftBtn: React.CSSProperties = {
  ...panelStyles.btn,
  textAlign: 'left'
};

export const PopControlPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => {
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.titleTeal}>Step 24 · Multi-Monitor Popout Portal</div>
      <div style={panelStyles.body}>
        Detach tabs into native OS browser windows via <code style={panelStyles.inlineCode}>window.open</code> React Portals without unmounting state.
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
      <div style={panelStyles.monoCard}>
        Popped-out views: [{popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]
      </div>
    </div>
  );
};

export const PopMonitorAPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [count, setCount] = useState(1);
  return (
    <div style={panelStyles.root}>
      <strong style={panelStyles.subHeading}>Monitor A · Stateful Counter</strong>
      <div style={panelStyles.monoCard}>Live Counter: <strong>{count}</strong></div>
      <button type="button" style={leftBtn} onClick={() => setCount(c => c + 1)}>
        Increment (+1) — Preserved Across OS Window Portal
      </button>
    </div>
  );
};

export const PopMonitorBPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Monitor B · Secondary Feed</strong>
    <div style={panelStyles.body}>
      Included when <code style={panelStyles.inlineCode}>popoutGroup(&apos;pop-side-group&apos;)</code> launches a multi-tab OS popout window.
    </div>
  </div>
);
