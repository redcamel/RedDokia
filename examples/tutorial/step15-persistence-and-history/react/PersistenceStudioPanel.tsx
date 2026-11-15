import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const textareaStyle: React.CSSProperties = {
  flex: 1,
  boxSizing: 'border-box',
  padding: '10px 12px',
  borderRadius: '8px',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '12px',
  lineHeight: 1.5,
  resize: 'none',
  outline: 'none',
  minHeight: 120,
};

/**
 * [EN] Studio panel combining layout Undo/Redo (`undoLayout`, `redoLayout`), JSON snapshot export/import, and `resetLayout()`.
 * [KO] 레이아웃 실행 취소(`undoLayout`, `redoLayout`), JSON 스냅샷 내보내기/복원(`exportLayoutJson`, `importLayoutJson`), 초기화(`resetLayout`)를 한곳에서 제어합니다.
 */
export default function PersistenceStudioPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState(
    'Auto-saved via storageKey="reddokia-tutorial-step15".'
  );

  const canUndo = controller.canUndo();
  const canRedo = controller.canRedo();

  const handleExport = () => {
    const exported = controller.exportLayoutJson();
    setJsonText(exported);
    setStatus(`Exported ${exported.length} chars. Move tabs, then click Import!`);
  };

  const handleImport = () => {
    if (!jsonText.trim()) {
      setStatus('Click "Export JSON" first to capture a snapshot.');
      return;
    }
    const ok = controller.importLayoutJson(jsonText);
    setStatus(ok ? 'Restored snapshot via importLayoutJson()!' : 'Invalid JSON.');
  };

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 15 · Persistence &amp; History
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          disabled={!canUndo}
          onClick={() => controller.undoLayout()}
        >
          ← Undo (Alt+Z)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          disabled={!canRedo}
          onClick={() => controller.redoLayout()}
        >
          Redo (Alt+Shift+Z) →
        </button>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={handleExport}
        >
          Export JSON
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={handleImport}
        >
          Import JSON
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reset Layout
        </button>
      </div>
      <div className="rd-panel-mono-meta">{status}</div>
      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style={textareaStyle}
      />
    </div>
  );
}
