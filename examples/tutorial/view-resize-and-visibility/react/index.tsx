import { useState } from 'react';
import { RedDokia, type RedDokiaResizeEvent } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates host-level `onViewResize` telemetry combined with panel-level `width`/`height` and `active`/`visible` rAF pause/resume.
 * [KO] 호스트 레벨 `onViewResize` 이벤트 수신과 패널 내부 `width`/`height`·`active`/`visible` 기반 rAF 일시정지/재개를 시연합니다.
 */
export default function App() {
  const [lastResizeMap, setLastResizeMap] = useState<
    Readonly<Record<string, RedDokiaResizeEvent>>
  >({});
  const entries = Object.entries(lastResizeMap);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          padding: '10px 14px',
          borderBottom: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
          fontSize: 12,
        }}
      >
        <span>
          <code>onViewResize(events)</code> — 1-frame batched payload
        </span>
        <pre
          style={{
            margin: 0,
            padding: '8px 12px',
            borderRadius: 6,
            background: 'rgba(9, 12, 18, 0.78)',
            border: '1px solid var(--rd-border)',
            fontSize: 11.5,
            lineHeight: 1.5,
            whiteSpace: 'pre',
            overflowX: 'auto',
          }}
        >
          {entries.length > 0
            ? `{\n${entries
                .map(
                  ([vid, evt]) =>
                    `  "${vid}": { viewId: "${evt.viewId}", groupId: "${evt.groupId}", left: ${Math.round(evt.left)}, top: ${Math.round(evt.top)}, width: ${Math.round(evt.width)}, height: ${Math.round(evt.height)} }`
                )
                .join(',\n')}\n}`
            : 'Drag the center sash to inspect the batched onViewResize payload'}
        </pre>
      </header>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={viewsSchema}
          layout={layoutSchema}
          onViewResize={(events) => setLastResizeMap(events)}
        />
      </div>
    </div>
  );
}
