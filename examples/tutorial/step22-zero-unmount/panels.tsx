import React, { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

let canvasMounts = 0;
let canvasUnmounts = 0;

export const ZuKeepAliveCanvasPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId, controller }) => {
  const [ticks, setTicks] = useState(0);
  const [note, setNote] = useState('WebGL Context #1');
  const [, force] = useState(0);

  useEffect(() => {
    canvasMounts += 1;
    force(v => v + 1);
    const id = window.setInterval(() => setTicks(t => t + 1), 1000);
    return () => {
      canvasUnmounts += 1;
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 22 · Zero-Unmount Keep-Alive</div>
      <div className="rd-panel-mono-card">
        Mounts: <strong>{canvasMounts}</strong> · DOM Unmount: <strong>{canvasUnmounts}</strong> · Timer: <strong>{ticks}s</strong> · Host: <strong>{groupId ?? 'floating'}</strong>
      </div>
      <input
        value={note}
        onChange={e => setNote(e.target.value)}
        className="rd-panel-input"
      />
      <div className="rd-panel-row">
        <button type="button" className="rd-panel-btn" onClick={() => setTicks(t => t + 10)}>+10 Ticks</button>
        <button type="button" className="rd-panel-btn" onClick={() => controller.dockViewToGroup('zu-keepalive-canvas', 'zu-right-group', 'center')}>Move Right</button>
        <button type="button" className="rd-panel-btn" onClick={() => controller.floatView('zu-keepalive-canvas', { width: 340, height: 240 })}>Float Tab</button>
      </div>
    </div>
  );
};

export const ZuLazyProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Lazy Probe (eagerMount: false)</strong>
      <div className="rd-panel-mono-card">First mounted when tab first activated: {mountedAt}</div>
    </div>
  );
};

export const ZuEagerProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Eager Probe (eagerMount: true)</strong>
      <div className="rd-panel-mono-card">Mounted immediately at boot in background: {mountedAt}</div>
    </div>
  );
};

export const ZuDropTargetPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Drop Target ({groupId})</strong>
    <div className="rd-panel-body">
      Drag <code className="rd-panel-inline-code">Keep-Alive State</code> here or float it — timer, input value, and DOM node stay mounted with <code className="rd-panel-inline-code">DOM Unmount = 0</code>.
    </div>
  </div>
);
