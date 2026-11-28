import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Opens real OS local files dropped onto any docking zone via `onExternalNativeDrop` with live text/image preview.
 * [KO] OS 탐색기에서 끌어다 놓은 실제 로컬 파일을 `onExternalNativeDrop`으로 새 탭에 열고 텍스트·이미지 미리보기를 표시합니다.
 */
export default function App() {
  const [nextFileIndex, setNextFileIndex] = useState(1);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <RedDokia
        views={viewsSchema}
        layout={layoutSchema}
        // [EN] Convert dropped OS files into docked tabs carrying the `File` object in `params`
        // [KO] 드롭된 OS 로컬 파일 목록을 `File` 객체가 담긴 새 탭 스펙 배열로 변환합니다.
        onExternalNativeDrop={({ files }) => {
          if (files.length === 0) return;
          const batchIndex = nextFileIndex;
          setNextFileIndex(batchIndex + 1);
          return files.map((file, idx) => ({
            viewId: `os-file-${batchIndex}-${idx}`,
            templateId: 'dropped-file',
            title: file.name,
            params: {
              file,
              fileName: file.name,
              mimeType: file.type || 'application/octet-stream',
              sizeKb: Math.max(1, Math.round(file.size / 1024)),
            },
          }));
        }}
      />
    </div>
  );
}
