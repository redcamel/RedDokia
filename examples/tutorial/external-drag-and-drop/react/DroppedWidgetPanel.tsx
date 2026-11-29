import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Displays payload metadata (`params`) injected when a widget is docked via `startExternalDrag()`.
 * [KO] `startExternalDrag()`로 도킹된 위젯의 메타데이터(`params`)를 표시합니다.
 */
export default function DroppedWidgetPanel({
  viewId,
  viewSchema,
  params,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title ?? viewId}</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        Docked from an external pointer drag via{' '}
        <code>controller.startExternalDrag()</code> using{' '}
        <code>templateId: &apos;dropped-widget&apos;</code>. The injected{' '}
        <code>params</code> payload is shown below.
      </p>
      <pre
        style={{
          margin: '0 0 12px',
          padding: '10px 12px',
          borderRadius: 6,
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
          color: 'var(--rd-text-main)',
          fontSize: 13,
          lineHeight: 1.5,
          overflow: 'auto',
        }}
      >
        {JSON.stringify(params ?? {}, null, 2)}
      </pre>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try pressing and dragging <strong>Chart Widget</strong> from the top bar
        onto any edge or center docking zone to spawn more tabs.
      </p>
    </div>
  );
}
