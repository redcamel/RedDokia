import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Displays dropped OS file or HTML5 asset metadata (`params`) received via `onExternalNativeDrop`.
 * [KO] `onExternalNativeDrop`으로 드롭된 OS 파일 또는 HTML5 에셋의 메타데이터(`params`)를 표시합니다.
 */
export default function DroppedFilePanel({
  viewId,
  viewSchema,
  params,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>
        {viewSchema?.title ?? viewId} (<code>{viewId}</code>)
      </h3>
      {params?.source === 'Initial Workspace' && (
        <p>
          Drop any file from your OS explorer or drag{' '}
          <strong>Asset_Scene.glb</strong> from the top bar onto any docking
          zone.
        </p>
      )}
      <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
    </div>
  );
}
