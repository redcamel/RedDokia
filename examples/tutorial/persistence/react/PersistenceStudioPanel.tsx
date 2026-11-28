import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Studio panel combining `storageKey` auto-save, JSON snapshot export/import, and `resetLayout()`.
 * [KO] `storageKey` 자동 저장, JSON 스냅샷 내보내기/복원(`exportLayoutJson`, `importLayoutJson`), 초기화(`resetLayout`)를 한곳에서 제어합니다.
 */
export default function PersistenceStudioPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState(
    'Auto-saved via storageKey="reddokia-tutorial-persistence-v1".'
  );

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
    const isRestored = controller.importLayoutJson(jsonText);
    setStatus(
      isRestored ? 'Restored snapshot via importLayoutJson()!' : 'Invalid JSON.'
    );
  };

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: 20,
        boxSizing: 'border-box',
      }}
    >
      <h3 style={{ marginTop: 0 }}>Persistence Studio</h3>
      <ul>
        <li>
          <code>storageKey=&quot;reddokia-tutorial-persistence-v1&quot;</code> auto-saves
          to <code>localStorage</code>
        </li>
        <li>{status}</li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style={{
          flex: 1,
          minHeight: 160,
          width: '100%',
          boxSizing: 'border-box',
          marginTop: 12,
          resize: 'none',
          fontFamily: 'var(--rd-font-mono, monospace)',
          fontSize: 13,
          lineHeight: 1.5,
        }}
      />
    </div>
  );
}
