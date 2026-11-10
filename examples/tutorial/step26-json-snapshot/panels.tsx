import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const snapshotTextareaStyle: React.CSSProperties = {
  ...panelStyles.textarea,
  minHeight: 160
};

const startBtnStyle: React.CSSProperties = {
  ...panelStyles.btn,
  alignSelf: 'flex-start'
};

const mutedMonoCardStyle: React.CSSProperties = {
  ...panelStyles.monoCard,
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
    <div style={panelStyles.root}>
      <div style={panelStyles.titleTeal}>Step 26 · Lossless JSON Snapshot</div>
      <div style={panelStyles.row}>
        <button
          type="button"
          style={panelStyles.btnPrimary}
          onClick={handleExport}
        >
          Export JSON
        </button>
        <button type="button" style={panelStyles.btn} onClick={handleImport}>
          Import JSON
        </button>
        <button type="button" style={panelStyles.btn} onClick={() => controller.resetLayout()}>
          Reset Default
        </button>
      </div>
      <div style={panelStyles.monoMeta}>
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
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Sandbox A</strong>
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
  <div style={panelStyles.root}>
    <strong style={panelStyles.subHeading}>Sandbox B</strong>
    <div style={mutedMonoCardStyle}>
      Bounds: <strong style={mainTextStyle}>{Math.round(width)} × {Math.round(height)} px</strong>
    </div>
  </div>
);
