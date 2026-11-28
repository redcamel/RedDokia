import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates dragging external palette chips via `startExternalDrag` and dropping HTML5 / OS files via `onExternalNativeDrop`.
 * [KO] 외부 팔레트 칩 드래그(`startExternalDrag`)와 HTML5 / OS 파일 드롭(`onExternalNativeDrop`)을 시연합니다.
 */
export default function App() {
  const dockRef = useRef<RedDokiaController>(null);
  const [nextWidgetIndex, setNextWidgetIndex] = useState(2);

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
        <button
          type="button"
          style={{ cursor: 'grab' }}
          onPointerDown={(e) => {
            const widgetIndex = nextWidgetIndex;
            setNextWidgetIndex(widgetIndex + 1);
            // [EN] Start a RedDokia pointer drag with live docking ghost & zone guides
            // [KO] 도킹 고스트와 드롭 영역 가이드를 띄우는 RedDokia 외부 포인터 드래그 시작
            dockRef.current?.startExternalDrag(e, {
              viewId: `widget-drag-${widgetIndex}`,
              templateId: 'dropped-widget',
              title: `Dragged Widget #${widgetIndex}`,
              params: {
                source: 'startExternalDrag',
                kind: 'Chart',
                label: `AnalyticsChart_${widgetIndex}`,
              },
            });
          }}
        >
          ⋮⋮ Chart Widget (startExternalDrag)
        </button>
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
          📄 Asset_Scene.glb (onExternalNativeDrop)
        </div>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          ref={dockRef}
          views={viewsSchema}
          layout={layoutSchema}
          // [EN] Handle native HTML5 drags and OS local file drops into any docking zone
          // [KO] 네이티브 HTML5 드래그와 OS 로컬 파일 드롭을 새 탭 스펙으로 변환
          onExternalNativeDrop={({ files, dataTransfer }) => {
            const widgetIndex = nextWidgetIndex;
            setNextWidgetIndex(widgetIndex + 1);
            if (files.length > 0) {
              return files.map((file, fileIdx) => ({
                viewId: `native-file-${widgetIndex}-${fileIdx}`,
                templateId: 'dropped-widget',
                title: file.name,
                params: {
                  source: 'OS File Drop',
                  kind: file.type || 'application/octet-stream',
                  label: file.name,
                  sizeKb: Math.max(1, Math.round(file.size / 1024)),
                },
              }));
            }
            const label =
              dataTransfer?.getData('text/plain') || `NativeAsset_${widgetIndex}`;
            return {
              viewId: `native-asset-${widgetIndex}`,
              templateId: 'dropped-widget',
              title: `${label} #${widgetIndex}`,
              params: {
                source: 'HTML5 Drag & Drop',
                kind: 'Asset',
                label,
              },
            };
          }}
        />
      </div>
    </div>
  );
}
