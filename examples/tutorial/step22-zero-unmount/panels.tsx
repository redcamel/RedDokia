import React, { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

let canvasMounts = 0;
let canvasUnmounts = 0;

const panelWrap: React.CSSProperties = {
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

const boxStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums'
};

const inputStyle: React.CSSProperties = {
  minHeight: 36,
  padding: '8px 14px',
  borderRadius: 8,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13.5,
  outline: 'none'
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
      <div style={titleStyle}>Step 22 · Zero-Unmount Keep-Alive</div>
      <div style={boxStyle}>
        Mounts: <strong>{canvasMounts}</strong> · DOM Unmount: <strong>{canvasUnmounts}</strong> · Timer: <strong>{ticks}s</strong> · Host: <strong>{groupId ?? 'floating'}</strong>
      </div>
      <input
        value={note}
        onChange={e => setNote(e.target.value)}
        style={inputStyle}
      />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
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
      <strong style={subHeadingStyle}>Lazy Probe (eagerMount: false)</strong>
      <div style={boxStyle}>First mounted when tab first activated: {mountedAt}</div>
    </div>
  );
};

export const ZuEagerProbePanel: React.FC<RedDokiaViewRenderProps> = () => {
  const [mountedAt] = useState(() => new Date().toLocaleTimeString());
  return (
    <div style={panelWrap}>
      <strong style={subHeadingStyle}>Eager Probe (eagerMount: true)</strong>
      <div style={boxStyle}>Mounted immediately at boot in background: {mountedAt}</div>
    </div>
  );
};

export const ZuDropTargetPanel: React.FC<RedDokiaViewRenderProps> = ({ groupId }) => (
  <div style={panelWrap}>
    <strong style={subHeadingStyle}>Drop Target ({groupId})</strong>
    <div style={bodyStyle}>
      Drag <code style={inlineCodeStyle}>Keep-Alive State</code> here or float it — timer, input value, and DOM node stay mounted with <code style={inlineCodeStyle}>DOM Unmount = 0</code>.
    </div>
  </div>
);
