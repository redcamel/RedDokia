import { useEffect, useRef, useState, type ChangeEvent } from 'react';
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

/**
 * [EN] Live JSON document monitor with Save/Load (`localStorage`) and `.json` file Export/Import to verify full editor round-trip persistence.
 * [KO] `localStorage` 저장·불러오기 및 `.json` 파일 내보내기·가져오기로 에디터 데이터 라운드트립을 검증하는 실시간 JSON 모니터 패널입니다.
 */
export default function DataMonitorPanel() {
  const preRef = useRef<HTMLPreElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [meta, setMeta] = useState<ScenePersistenceMeta>(() => ({
    ...scenePersistenceMeta,
  }));
  const [statusMessage, setStatusMessage] = useState<string>(
    scenePersistenceMeta.hasSavedData
      ? `Loaded saved data${scenePersistenceMeta.lastSavedAt ? ` (${scenePersistenceMeta.lastSavedAt})` : ''}`
      : 'Edit sliders, click Save, then Reset & Restore to verify round-trip.'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const syncView = () => {
      if (preRef.current) {
        preRef.current.textContent = formatSceneJson();
      }
      setMeta({ ...scenePersistenceMeta });
    };
    syncView();
    return subscribeSceneTransform(syncView);
  }, []);

  const handleSave = () => {
    if (saveSceneData()) {
      setStatusMessage(
        `Saved to localStorage${scenePersistenceMeta.lastSavedAt ? ` (${scenePersistenceMeta.lastSavedAt})` : ''}`
      );
    } else {
      setStatusMessage('Failed to save to localStorage.');
    }
  };

  const handleLoad = () => {
    if (loadSceneData()) {
      setStatusMessage(
        `Restored saved data${scenePersistenceMeta.lastSavedAt ? ` (${scenePersistenceMeta.lastSavedAt})` : ''}`
      );
    } else {
      setStatusMessage('No saved data found yet.');
    }
  };

  const handleExport = () => {
    exportSceneJsonFile();
    setStatusMessage('Exported canvas-transform-save.json');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importSceneJsonText(String(reader.result ?? ''));
      if (result.ok) {
        setStatusMessage(`Loaded file: ${file.name}`);
      } else if ('error' in result) {
        setStatusMessage(result.error);
      }
    };
    reader.readAsText(file);
  };

  const handleCopy = () => {
    void navigator.clipboard?.writeText(formatSceneJson());
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <h3 style={{ margin: 0 }}>Save Data (JSON)</h3>
        <code>{meta.isDirty ? 'Modified ●' : 'Saved'}</code>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7 }}>
            Browser Storage (localStorage)
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button type="button" onClick={handleSave}>
              Save
            </button>
            <button
              type="button"
              onClick={handleLoad}
              disabled={!meta.hasSavedData}
            >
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
            <button type="button" onClick={handleImportClick}>
              Import .json
            </button>
            <button type="button" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy'}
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
      </div>

      <div style={{ fontSize: 12, opacity: 0.78 }}>{statusMessage}</div>

      <pre ref={preRef} style={{ margin: 0 }} />
    </div>
  );
}
