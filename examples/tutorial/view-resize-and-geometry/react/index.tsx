import { useState } from 'react';
import { RedDokia, type RedDokiaResizeEvent } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates receiving batched `onViewResize(events)` telemetry (size, coordinates, and host DOM `element`) outside RedDokia alongside panel-level geometry props.
 * [KO] RedDokia 외부 호스트에서 실시간 `onViewResize(events)`(크기·좌표·호스트 DOM `element`)를 수신하고 패널 내부 지오메트리와 동기화하는 예제입니다.
 */
export default function App() {
  const [resizeEvents, setResizeEvents] = useState<
    Readonly<Record<string, RedDokiaResizeEvent>>
  >({});
  const entries = Object.entries(resizeEvents);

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
          fontSize: 14,
        }}
      >
        <span>
          <strong>External Host</strong> · <code>onViewResize(events)</code> — 1-frame batched payload delivered outside RedDokia
        </span>
        <pre
          style={{
            margin: 0,
            padding: '8px 12px',
            borderRadius: 6,
            background: 'var(--rd-panel-bg)',
            color: 'var(--rd-text-main)',
            border: '1px solid var(--rd-border)',
            fontSize: 13,
            lineHeight: 1.5,
            whiteSpace: 'pre',
            overflowX: 'auto',
          }}
        >
          {entries.length > 0
            ? `{\n${entries
                .map(
                  ([vid, evt]) =>
                    `  "${vid}": { viewId: "${evt.viewId}", groupId: "${evt.groupId}", left: ${Math.round(evt.left)}, top: ${Math.round(evt.top)}, width: ${Math.round(evt.width)}, height: ${Math.round(evt.height)}, element: ${evt.element ? `<${evt.element.tagName.toLowerCase()}.${evt.element.className}>` : 'null'} }`
                )
                .join(',\n')}\n}`
            : 'Drag the center sash to inspect the batched onViewResize payload'}
        </pre>
      </header>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={viewsSchema}
          layout={layoutSchema}
          // [EN] Receive a 1-frame batched viewId-keyed map (size, coords, host DOM `element`) outside RedDokia
          // [KO] RedDokia 외부 호스트에서 변경된 뷰의 크기·좌표·호스트 DOM(`element`)을 실시간으로 수신
          onViewResize={(events) => setResizeEvents(events)}
        />
      </div>
    </div>
  );
}
