import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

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
  minHeight: 160,
};

/**
 * [EN] JSON Snapshot Studio panel ('snap-serializer') demonstrating `exportLayoutJson()` and `importLayoutJson()`.
 * [KO] `exportLayoutJson()`과 `importLayoutJson()`을 시연하는 JSON 스냅샷 스튜디오 패널('snap-serializer')입니다.
 */
export default function SnapSerializerPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState(
    'Click "Export JSON" to capture current layout snapshot.'
  );

  // [EN] Serialize current layout state into a formatted JSON string
  // [KO] 현재 레이아웃 상태를 포맷된 JSON 문자열로 직렬화
  const handleExport = () => {
    const exported = controller.exportLayoutJson();
    setJsonText(exported);
    setStatus(
      `Exported ${exported.length} chars. Rearrange panels, then click "Import JSON"!`
    );
  };

  // [EN] Restore layout state from the JSON snapshot string
  // [KO] JSON 스냅샷 문자열로부터 레이아웃 상태 복원
  const handleImport = () => {
    if (!jsonText.trim()) {
      setStatus('Export or paste valid snapshot JSON first.');
      return;
    }
    const ok = controller.importLayoutJson(jsonText);
    setStatus(
      ok
        ? 'Snapshot restored via importLayoutJson()!'
        : 'Invalid snapshot JSON.'
    );
  };

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 26 · Lossless JSON Snapshot
      </div>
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
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reset Default
        </button>
      </div>
      <div className="rd-panel-mono-meta">{status}</div>
      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder='{ "__reddokiaSnapshot": true, ... }'
        style={snapshotTextareaStyle}
      />
    </div>
  );
}
