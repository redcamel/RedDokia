import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const snapshotTextareaStyle: React.CSSProperties = {
  flex: 1,
  boxSizing: 'border-box',
  padding: '14px 16px',
  borderRadius: '10px',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  resize: 'none',
  outline: 'none',
  minHeight: 160
};

const startBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  alignSelf: 'flex-start'
};

const mutedMonoCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)'
};

const mainTextStyle: React.CSSProperties = {
  color: 'var(--rd-text-main)'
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
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 26 · Lossless JSON Snapshot</div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={handleExport}
        >
          Export JSON
        </button>
        <button type="button" className="rd-panel-btn" onClick={handleImport}>
          Import JSON
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => controller.resetLayout()}>
          Reset Default
        </button>
      </div>
      <div className="rd-panel-mono-meta">
        {status}
      </div>
      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder="{ &quot;__reddokiaSnapshot&quot;: true, ... }"
        style={snapshotTextareaStyle}
      />
    </div>
  );
};

export const SnapSandboxAPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Sandbox A</strong>
    <button
      type="button"
      style={startBtnStyle}
      onClick={() => controller.splitGroup('snap-right', 'vertical')}
    >
      Split Vertical
    </button>
  </div>
);

export const SnapSandboxBPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div className="rd-panel-root">
    <strong className="rd-panel-subheading">Sandbox B</strong>
    <div style={mutedMonoCardStyle}>
      Bounds: <strong style={mainTextStyle}>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
  </div>
);
