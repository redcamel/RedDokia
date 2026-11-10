import React, { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

let canvasMounts = 0;
let canvasUnmounts = 0;

const panelWrap: React.CSSProperties = {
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

const boxStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12
};

const btnStyle: React.CSSProperties = {
  padding: '6px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600
};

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
    <div style={panelWrap}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 22 · Zero-Unmount Keep-Alive</div>
      <div style={boxStyle}>
        Mounts: <strong>{canvasMounts}</strong> · DOM Unmount: <strong>{canvasUnmounts}</strong> · Timer: <strong>{ticks}s</strong> · Host: <strong>{groupId ?? 'floating'}</strong>
      </div>
      <input
        value={note}
        onChange={e => setNote(e.target.value)}
        style={{ ...boxStyle, outline: 'none', color: 'var(--rd-text-main)' }}
      />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" style={btnStyle} onClick={() => setTicks(t => t + 10)}>+10 Ticks</button>
        <button type="button" style={btnStyle} onClick={() => controller.dockViewToGroup('zu-keepalive-canvas', 'zu-right-group', 'center')}>Move Right</button>
        <button type="button" style={btnStyle} onClick={() => controller.floatView('zu-keepalive-canvas', { width: 340, height: 240 })}>Float Tab</button>
      </div>
    </div>
  );
};

export const ZuLazyProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div style={panelWrap}>
      <strong>Lazy Probe (eagerMount: false)</strong>
      <div style={boxStyle}>First mounted when tab first activated: {mountedAt}</div>
    </div>
  );
};

export const ZuEagerProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div style={panelWrap}>
      <strong>Eager Probe (eagerMount: true)</strong>
      <div style={boxStyle}>Mounted immediately at boot in background: {mountedAt}</div>
    </div>
  );
};

export const ZuDropTargetPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div style={panelWrap}>
    <strong>Drop Target ({groupId})</strong>
    <div style={{ color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
      Drag <code>Keep-Alive State</code> here or float it — timer, input value, and DOM node stay mounted with <code>DOM Unmount = 0</code>.
    </div>
  </div>
);
