var e=`import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  exportSceneJsonFile,
  formatSceneJson,
  importSceneJsonText,
  loadSceneData,
  saveSceneData,
  scenePersistenceMeta,
  subscribeSceneTransform,
  type ScenePersistenceMeta,
} from '../sceneState';

function withSavedTime(label: string): string {
  return scenePersistenceMeta.lastSavedAt
    ? \`\${label} (\${scenePersistenceMeta.lastSavedAt})\`
    : label;
}

/**
 * [EN] Live JSON document monitor with \`localStorage\` Save/Restore and \`.json\` file Export/Import.
 * [KO] \`localStorage\` 저장·복원과 \`.json\` 파일 내보내기·가져오기로 데이터 일관성을 검증하는 JSON 모니터 패널입니다.
 */
export default function DataMonitorPanel() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [jsonText, setJsonText] = useState<string>(() => formatSceneJson());
  const [meta, setMeta] = useState<ScenePersistenceMeta>(() => ({
    ...scenePersistenceMeta,
  }));
  const [statusMessage, setStatusMessage] = useState<string>(() =>
    scenePersistenceMeta.hasSavedData
      ? withSavedTime('Loaded saved data')
      : 'Edit sliders, click Save, then Reset & Restore to verify.'
  );

  useEffect(() => {
    return subscribeSceneTransform(() => {
      setJsonText(formatSceneJson());
      setMeta({ ...scenePersistenceMeta });
    });
  }, []);

  const handleSave = () => {
    setStatusMessage(
      saveSceneData()
        ? withSavedTime('Saved to localStorage')
        : 'Failed to save to localStorage.'
    );
  };

  const handleRestore = () => {
    setStatusMessage(
      loadSceneData()
        ? withSavedTime('Restored saved data')
        : 'No saved data found yet.'
    );
  };

  const handleExport = () => {
    exportSceneJsonFile();
    setStatusMessage('Exported canvas-transform-save.json');
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importSceneJsonText(String(reader.result ?? ''));
      if (result.ok) {
        setStatusMessage(\`Loaded file: \${file.name}\`);
      } else if ('error' in result) {
        setStatusMessage(result.error);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <h3 style={{ margin: 0 }}>Save Data (JSON)</h3>
        <code>{meta.isDirty ? 'Modified ●' : 'Saved'}</code>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7 }}>
          Browser Storage (localStorage)
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button type="button" onClick={handleSave}>
            Save
          </button>
          <button type="button" onClick={handleRestore} disabled={!meta.hasSavedData}>
            Restore
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7 }}>
          JSON File
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button type="button" onClick={handleExport}>
            Export .json
          </button>
          <button type="button" onClick={() => fileInputRef.current?.click()}>
            Import .json
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <div style={{ fontSize: 12, opacity: 0.78 }}>{statusMessage}</div>
      <pre style={{ margin: 0 }}>{jsonText}</pre>
    </div>
  );
}
`;export{e as default};