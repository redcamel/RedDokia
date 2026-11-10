import React, { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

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
    <div style={panelStyles.root}>
      <div style={panelStyles.titleTeal}>Step 22 · Zero-Unmount Keep-Alive</div>
      <div style={panelStyles.monoCard}>
        Mounts: <strong>{canvasMounts}</strong> · DOM Unmount: <strong>{canvasUnmounts}</strong> · Timer: <strong>{ticks}s</strong> · Host: <strong>{groupId ?? 'floating'}</strong>
      </div>
      <input
        value={note}
        onChange={e => setNote(e.target.value)}
        style={panelStyles.input}
      />
      <div style={panelStyles.row}>
        <button type="button" style={panelStyles.btn} onClick={() => setTicks(t => t + 10)}>+10 Ticks</button>
        <button type="button" style={panelStyles.btn} onClick={() => controller.dockViewToGroup('zu-keepalive-canvas', 'zu-right-group', 'center')}>Move Right</button>
        <button type="button" style={panelStyles.btn} onClick={() => controller.floatView('zu-keepalive-canvas', { width: 340, height: 240 })}>Float Tab</button>
      </div>
    </div>
  );
};

export const ZuLazyProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div style={panelStyles.root}>
      <strong style={panelStyles.subHeading}>Lazy Probe (eagerMount: false)</strong>
      <div style={panelStyles.monoCard}>First mounted when tab first activated: {mountedAt}</div>
    </div>
  );
};

export const ZuEagerProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div style={panelStyles.root}>
      <strong style={panelStyles.subHeading}>Eager Probe (eagerMount: true)</strong>
      <div style={panelStyles.monoCard}>Mounted immediately at boot in background: {mountedAt}</div>
    </div>
  );
};

export const ZuDropTargetPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Drop Target ({groupId})</strong>
    <div style={panelStyles.body}>
      Drag <code style={panelStyles.inlineCode}>Keep-Alive State</code> here or float it — timer, input value, and DOM node stay mounted with <code style={panelStyles.inlineCode}>DOM Unmount = 0</code>.
    </div>
  </div>
);
