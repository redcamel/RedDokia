import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Controls manual JSON snapshot export (`exportLayoutJson`), restore (`importLayoutJson`), and initial layout reset (`resetLayout`).
 * [KO] 수동 JSON 스냅샷 내보내기(`exportLayoutJson`), 복원(`importLayoutJson`), 초기 레이아웃 복구(`resetLayout`)를 제어하는 패널입니다.
 */
export default function PersistenceStudioPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState(
    'Auto-saved via storageKey="reddokia-tutorial-persistence-v1".'
  );

  const handleExport = () => {
    // [EN] Serialize the current workspace layout (splits, tabs, theme, floating) into a JSON snapshot
    // [KO] 현재 워크스페이스 배치(분할·탭·테마·플로팅)를 JSON 문자열 스냅샷으로 직렬화
    const exported = controller.exportLayoutJson();
    setJsonText(exported);
    setStatus(`Exported ${exported.length} chars. Move tabs, then click Import!`);
  };

  const handleImport = () => {
    if (!jsonText.trim()) {
      setStatus('Click "Export JSON" first to capture a snapshot.');
      return;
    }
    // [EN] Restore the exact layout captured at export time (works with or without `storageKey`)
    // [KO] Export 시점의 레이아웃을 그대로 복원 (`storageKey` 유무와 무관하게 동작)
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
        padding: 18,
        lineHeight: 1.65,
        boxSizing: 'border-box',
      }}
    >
      <h3 style={{ margin: '0 0 8px' }}>Persistence Studio</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        <code>storageKey=&quot;reddokia-tutorial-persistence-v1&quot;</code>{' '}
        auto-saves every change to <code>localStorage</code>, while{' '}
        <code>exportLayoutJson()</code> and <code>importLayoutJson()</code>{' '}
        handle manual snapshots.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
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
      <p style={{ margin: '0 0 12px', fontSize: 14, opacity: 0.65 }}>{status}</p>
      <textarea
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style={{
          flex: 1,
          minHeight: 160,
          width: '100%',
          boxSizing: 'border-box',
          resize: 'none',
          fontFamily: 'var(--rd-font-mono, monospace)',
          fontSize: 13,
          lineHeight: 1.5,
        }}
      />
    </div>
  );
}
