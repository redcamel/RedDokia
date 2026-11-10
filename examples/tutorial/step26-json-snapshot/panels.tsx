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
      <div style={titleStyle}>Step 26 · Lossless JSON Snapshot</div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          style={{ ...btnStyle, background: 'var(--rd-accent)', borderColor: 'var(--rd-accent)', color: '#ffffff' }}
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
      <div
        style={{
          fontSize: 13,
          lineHeight: 1.65,
          color: 'var(--rd-text-muted)',
          fontFamily: 'var(--rd-font-mono)',
          fontVariantNumeric: 'tabular-nums'
        }}
      >
        {status}
      </div>
      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder="{ &quot;__reddokiaSnapshot&quot;: true, ... }"
        style={{
          flex: 1,
          minHeight: 160,
          resize: 'none',
          padding: '14px 16px',
          borderRadius: 10,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          color: 'var(--rd-text-main)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 13,
          lineHeight: 1.65,
          outline: 'none'
        }}
      />
    </div>
  );
};

export const SnapSandboxAPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Sandbox A</strong>
    <button
      type="button"
      style={{ ...btnStyle, alignSelf: 'flex-start' }}
      onClick={() => controller.splitGroup('snap-right', 'vertical')}
    >
      Split Vertical
    </button>
  </div>
);

export const SnapSandboxBPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={wrapStyle}>
    <strong style={subHeadingStyle}>Sandbox B</strong>
    <div style={{ ...cardStyle, color: 'var(--rd-text-muted)' }}>
      Bounds: <strong style={{ color: 'var(--rd-text-main)' }}>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
  </div>
);
