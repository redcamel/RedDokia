import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Displays payload metadata (`source`, `kind`, `label`, `sizeKb`) injected when dropped via `startExternalDrag` or `onExternalNativeDrop`.
 * [KO] `startExternalDrag` 또는 `onExternalNativeDrop`으로 드롭된 위젯/파일의 메타데이터(`params`)를 표시합니다.
 */
export default function DroppedWidgetPanel({
  viewId,
  viewSchema,
  params,
}: RedDokiaViewRenderProps) {
  const isInitial = params?.source === 'Initial Workspace';

  return (
    <div style={{ padding: 20 }}>
      <h3>
        {viewSchema?.title ?? viewId} (<code>{viewId}</code>)
      </h3>
      {isInitial && (
        <div
          style={{
            marginBottom: 14,
            padding: '12px 14px',
            borderRadius: 8,
            border: '1px dashed var(--rd-accent)',
            background: 'rgba(99, 102, 241, 0.08)',
          }}
        >
          <strong>Drop here to dock a new tab:</strong> drag any chip from the top{' '}
          <code>External Palette</code> (press &amp; drag, don&apos;t just click) or drop a
          real file from your OS file explorer.
        </div>
      )}
      <ul>
        <li>
          Source: <strong>{String(params?.source ?? 'Unknown')}</strong>
        </li>
        <li>
          Kind: <strong>{String(params?.kind ?? 'Widget')}</strong>
        </li>
        <li>
          Label: <strong>{String(params?.label ?? viewId)}</strong>
        </li>
        {params?.sizeKb !== undefined && (
          <li>
            Size: <strong>{String(params.sizeKb)} KB</strong>
          </li>
        )}
      </ul>
      <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
    </div>
  );
}
