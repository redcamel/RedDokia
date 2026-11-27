var e=`import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates dragging external palette chips via \`startExternalDrag\` and dropping HTML5 / OS files via \`onExternalNativeDrop\`.
 * [KO] 외부 팔레트 칩 드래그(\`startExternalDrag\`)와 HTML5 / OS 파일 드롭(\`onExternalNativeDrop\`)을 시연합니다.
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
            dockRef.current?.startExternalDrag(e, {
              viewId: \`widget-drag-\${widgetIndex}\`,
              templateId: 'dropped-widget',
              title: \`Dragged Widget #\${widgetIndex}\`,
              params: {
                source: 'startExternalDrag',
                kind: 'Chart',
                label: \`AnalyticsChart_\${widgetIndex}\`,
              },
            });
          }}
        >
          ⋮⋮ Drag Widget: Chart
        </button>
        <button
          type="button"
          style={{ cursor: 'grab' }}
          onPointerDown={(e) => {
            const widgetIndex = nextWidgetIndex;
            setNextWidgetIndex(widgetIndex + 1);
            dockRef.current?.startExternalDrag(e, {
              viewId: \`telemetry-drag-\${widgetIndex}\`,
              templateId: 'dropped-widget',
              title: \`Telemetry #\${widgetIndex}\`,
              params: {
                source: 'startExternalDrag',
                kind: 'Telemetry',
                label: \`NodeMetrics_\${widgetIndex}\`,
              },
            });
          }}
        >
          ⋮⋮ Drag Widget: Telemetry
        </button>
        <div
          draggable
          style={{
            cursor: 'grab',
            padding: '4px 10px',
            borderRadius: 6,
            border: '1px dashed var(--rd-accent)',
            fontSize: 12,
            userSelect: 'none',
          }}
          onDragStart={(e) => {
            e.dataTransfer.setData('text/plain', 'Asset_Scene.glb');
          }}
        >
          📄 Drop File / Asset
        </div>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          ref={dockRef}
          views={viewsSchema}
          layout={layoutSchema}
          onExternalNativeDrop={({ files, dataTransfer }) => {
            const widgetIndex = nextWidgetIndex;
            setNextWidgetIndex(widgetIndex + 1);
            if (files.length > 0) {
              return files.map((file, fileIdx) => ({
                viewId: \`native-file-\${widgetIndex}-\${fileIdx}\`,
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
              dataTransfer?.getData('text/plain') || \`NativeAsset_\${widgetIndex}\`;
            return {
              viewId: \`native-asset-\${widgetIndex}\`,
              templateId: 'dropped-widget',
              title: \`\${label} #\${widgetIndex}\`,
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
`;export{e as default};