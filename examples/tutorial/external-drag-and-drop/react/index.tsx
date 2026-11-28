import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates dragging external palette widgets into any docking zone via `controller.startExternalDrag()`.
 * [KO] 외부 팔레트 위젯을 `controller.startExternalDrag()`로 원하는 도킹 존에 바로 배치합니다.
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
              title: `Chart Widget #${widgetIndex}`,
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
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia ref={dockRef} views={viewsSchema} layout={layoutSchema} />
      </div>
    </div>
  );
}
