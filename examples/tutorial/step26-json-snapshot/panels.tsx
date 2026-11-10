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
  gap: 8,
  overflow: 'auto',
  fontSize: 13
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

export const SnapSerializerPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState('Click "Export JSON" to capture current layout snapshot.');

  const handleExport = () => {
    const exported = controller.exportLayoutJson();
    setJsonText(exported);
    setStatus(`Exported ${exported.length} chars. Rearrange panels, then click "Import JSON"!`);
  };

  const handleImport = () => {
    if (!jsonText.trim()) {
      setStatus('Export or paste valid snapshot JSON first.');
      return;
    }
    const ok = controller.importLayoutJson(jsonText);
    setStatus(ok ? 'Snapshot restored via importLayoutJson()!' : 'Invalid snapshot JSON.');
  };

  return (
    <div style={wrapStyle}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 26 · Lossless JSON Snapshot</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          style={{ ...btnStyle, background: 'var(--rd-accent)', borderColor: 'var(--rd-accent)', color: '#fff' }}
          onClick={handleExport}
        >
          Export JSON
        </button>
        <button type="button" style={btnStyle} onClick={handleImport}>
          Import JSON
        </button>
        <button type="button" style={btnStyle} onClick={() => controller.resetLayout()}>
          Reset Default
        </button>
      </div>
      <div style={{ fontSize: 11, color: 'var(--rd-text-muted)', fontFamily: 'var(--rd-font-mono)' }}>{status}</div>
      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder="{ &quot;__reddokiaSnapshot&quot;: true, ... }"
        style={{
          flex: 1,
          minHeight: 150,
          resize: 'none',
          padding: 10,
          borderRadius: 6,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          color: 'var(--rd-text-main)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 11
        }}
      />
    </div>
  );
};

export const SnapSandboxAPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={wrapStyle}>
    <strong>Sandbox A</strong>
    <button
      type="button"
      style={btnStyle}
      onClick={() => controller.splitGroup('snap-right', 'vertical')}
    >
      Split Vertical
    </button>
  </div>
);

export const SnapSandboxBPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <strong>Sandbox B</strong>
    <div style={{ color: 'var(--rd-text-muted)', fontFamily: 'var(--rd-font-mono)', fontSize: 12 }}>
      {Math.round(width)} × {Math.round(height)} px
    </div>
  </div>
);
