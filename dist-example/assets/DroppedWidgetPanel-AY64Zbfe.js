var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Displays payload metadata (\`source\`, \`kind\`, \`label\`, \`sizeKb\`) injected when dropped via \`startExternalDrag\` or \`onExternalNativeDrop\`.
 * [KO] \`startExternalDrag\` 또는 \`onExternalNativeDrop\`으로 드롭된 위젯/파일의 메타데이터(\`params\`)를 표시합니다.
 */
export default function DroppedWidgetPanel({
  viewId,
  viewSpec,
  params,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>
        {viewSpec?.title ?? viewId} (<code>{viewId}</code>)
      </h3>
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
`;export{e as default};