import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates handling real OS local file drops and HTML5 `draggable` assets via `onExternalNativeDrop`.
 * [KO] 실제 OS 로컬 파일 드롭과 HTML5 `draggable` 에셋 드롭을 `onExternalNativeDrop`으로 처리합니다.
 */
export default function App() {
  const [nextFileIndex, setNextFileIndex] = useState(2);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
          padding: '6px 10px',
          borderBottom: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
        }}
      >
        <div
          draggable
          style={{
            cursor: 'grab',
            padding: '4px 10px',
            borderRadius: 6,
            border: '1px dashed var(--rd-accent)',
            fontSize: 14,
            userSelect: 'none',
          }}
          onDragStart={(e) => {
            e.dataTransfer.setData('text/plain', 'Asset_Scene.glb');
          }}
        >
          📄 Asset_Scene.glb (HTML5 Drag)
        </div>
        <span style={{ fontSize: 13, opacity: 0.78 }}>
          or drop any local file from your OS explorer
        </span>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={viewsSchema}
          layout={layoutSchema}
          // [EN] Convert dropped OS files or HTML5 `dataTransfer` payloads into docked tabs
          // [KO] 드롭된 OS 파일 또는 HTML5 `dataTransfer` 페이로드를 새 탭 스펙으로 변환
          onExternalNativeDrop={({ files, dataTransfer }) => {
            const fileIndex = nextFileIndex;
            setNextFileIndex(fileIndex + 1);
            if (files.length > 0) {
              return files.map((file, idx) => ({
                viewId: `native-file-${fileIndex}-${idx}`,
                templateId: 'dropped-file',
                title: file.name,
                params: {
                  source: 'OS File Drop',
                  mimeType: file.type || 'application/octet-stream',
                  fileName: file.name,
                  sizeKb: Math.max(1, Math.round(file.size / 1024)),
                },
              }));
            }
            const fileName =
              dataTransfer?.getData('text/plain') || `NativeAsset_${fileIndex}`;
            return {
              viewId: `native-asset-${fileIndex}`,
              templateId: 'dropped-file',
              title: `${fileName} #${fileIndex}`,
              params: {
                source: 'HTML5 Drag & Drop',
                mimeType: 'model/gltf-binary',
                fileName,
              },
            };
          }}
        />
      </div>
    </div>
  );
}
