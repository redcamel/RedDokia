import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Studio panel combining layout Undo/Redo (`undoLayout`, `redoLayout`), JSON snapshot export/import, and `resetLayout()`.
 * [KO] 레이아웃 실행 취소(`undoLayout`, `redoLayout`), JSON 스냅샷 내보내기/복원(`exportLayoutJson`, `importLayoutJson`), 초기화(`resetLayout`)를 한곳에서 제어합니다.
 */
export default function PersistenceStudioPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState(
    'Auto-saved via storageKey="reddokia-tutorial-persistence".'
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
    <div style={{ padding: 20 }}>
      <h3>Persistence Studio</h3>
      <ul>
        <li>
          <code>storageKey=&quot;reddokia-tutorial-persistence&quot;</code> auto-saves
          to <code>localStorage</code>
        </li>
        <li>{status}</li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          disabled={!canUndo}
          onClick={() => controller.undoLayout()}
        >
          ← Undo (Alt+Z)
        </button>
        <button
          type="button"
          disabled={!canRedo}
          onClick={() => controller.redoLayout()}
        >
          Redo (Alt+Shift+Z) →
        </button>
        <button type="button" onClick={handleExport}>
          Export JSON
        </button>
        <button type="button" onClick={handleImport}>
          Import JSON
        </button>
        <button type="button" onClick={() => controller.resetLayout()}>
          Reset Layout
        </button>
      </div>
      <textarea
        rows={6}
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style={{ width: '100%', boxSizing: 'border-box', marginTop: 10 }}
      />
    </div>
  );
}
